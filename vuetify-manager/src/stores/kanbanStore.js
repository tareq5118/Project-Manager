// src/stores/KanbanStore.js
import { defineStore } from 'pinia'
import api from '@/plugins/axios' 
import router from '@/router'
const reverseStatus = { todo: 1, inprogress: 2, inreview: 3, done: 4 }

export const useKanbanStore = defineStore('kanban', {
  state: () => ({
    tasks: [],        
    isLoading: false,
    error: null
  }),

  getters: {
    tasksByStatus: (state) => (statusKey, projectId = null) => {
      const statusId = reverseStatus[statusKey] ?? null
      if (statusId === null) return []
      return state.tasks.filter(t => Number(t.statusId) === Number(statusId) && (projectId ? Number(t.projectId) === Number(projectId) : true))
    },

    countByStatus: (state) => (statusKey, projectId = null) => {
      return state.tasksByStatus ? state.tasksByStatus(statusKey, projectId).length : 0
    },

    getById: (state) => (id) => state.tasks.find(t => Number(t.id) === Number(id)) || null
  },

  actions: {

    async fetchTasks(projectId ) {
      this.isLoading = true
      try {
        // أفضل أن يكون endpoint: GET /projects/:projectId/tasks
        const url = `https://project-management-barakah.vercel.app/tasks/project/${projectId}` 
        const res = await api.get(url)
        this.tasks = res.data; 
        return this.tasks
      } catch (err) {
       
      } finally {
        this.isLoading = false
      }
    },
// 
    async createTask(newTask) {
      this.isLoading = true
      // this.setError(null)
      try {
        const res = await api.post('https://project-management-barakah.vercel.app/tasks', newTask)
         await this.fetchTasks(newTask.projectId)
      } catch (err) {
        // this.setError('Failed to create task')
        // console.error('createTask error', err)
        throw err
      } finally {
        this.isLoading = false
      }
    },

    // تحديث مهمة
    async updateTask(id, taskData) {
      this.isLoading = true
      // this.setError(null)
      try {
        const res = await api.patch(`https://project-management-barakah.vercel.app/tasks/${id}`, taskData)
         await this.fetchTasks(taskData.projectId)
        return res.data
      } catch (err) {
        // this.setError('Failed to update task')
        // console.error('updateTask error', err)
        throw err
      } finally {
        this.isLoading = false
      }
    },

    // حذف مهمة
    async deleteTask(id) {
       const projectId = Number(router.currentRoute.value.params.projectId)
      this.isLoading = true
      try {
        await api.delete(`https://project-management-barakah.vercel.app/tasks/${id}`)
        if (projectId) await this.fetchTasks(projectId)
        return true
      } catch (err) {
        console.error('deleteTask error', err)
        throw err
      } finally {
        this.isLoading = false
      }
    },

   
async moveTask({ id, direction, projectId = null }) {
  this.isLoading = true
  try {
    const task = this.tasks.find(t => Number(t.id) === Number(id))
    if (!task) {
      return null
    }

    const current = Number(task.statusId) || 1
    const MIN = 1
    const MAX = 4

    let newStatus = current
    if (direction === 'right') newStatus = Math.min(MAX, current + 1)
    else if (direction === 'left') newStatus = Math.max(MIN, current - 1)

    if (newStatus === current) return task

    const payload = { statusId: Number(newStatus) }
    const res = await this.updateTask(id, payload)

    const pid = projectId ?? task.projectId ?? null
    if (pid) await this.fetchTasks(pid)

    return res
  } catch (err) {

    // this.setError('Failed to move task')
    // throw err
  } finally {
    this.isLoading = false
  }
}

  }
})
