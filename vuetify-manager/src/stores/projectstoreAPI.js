// src/stores/projectStore.js
import { defineStore } from 'pinia'
// import api from '@/lib/axios'

export const useProjectStore = defineStore('projects', {
  state: () => ({
    projects: [],      // سيحتوي على المشاريع كما يرجعها السيرفر
    loading: false,
    error: null
  }),

  getters: {
    // عدد المشاريع
    count: (state) => state.projects.length,

    // إحضار مشروع حسب id
    getById: (state) => (id) => state.projects.find(p => p.id === id) || null,

    // فلترة عامة قابلة للاستعمال من الواجهة
    filtered: (state) => (query = '', status = null, start = null, end = null) => {
      const q = (query || '').toLowerCase().trim()
      const s = start ? new Date(start) : null
      const e = end ? new Date(end) : null

      return state.projects.filter(p => {
        if (status && status !== 'All' && p.status && p.status !== status) return false
        if (q && !(`${p.name} ${p.description}`.toLowerCase().includes(q))) return false
        const due = p.dueDate ? new Date(p.dueDate) : null
        if (s && due && due < s) return false
        if (e && due && due > e) return false
        return true
      })
    }
  },

  actions: {
    // =========================
    // FETCH ALL
    // =========================
    async fetchProjects() {
      this.loading = true
      this.error = null
      try {
        const res = await api.get('/projects') // GET /projects
        // نفترض res.data مصفوفة مشاريع كما في الـspec
        this.projects = Array.isArray(res.data) ? res.data : []
        return this.projects
      } catch (err) {
        this.error = err.response?.data?.message || err.message || 'Failed to fetch projects'
        throw err
      } finally {
        this.loading = false
      }
    },

    // =========================
    // ADD (POST /projects)
    // =========================
    // payload: { name, description, dueDate }
    async addProjectRemote(payload) {
      this.loading = true
      this.error = null
      try {
        const res = await api.post('/projects', payload) 
        const created = res.data
       
        this.projects.unshift(created)
        return created
      } catch (err) {
        this.error = err.response?.data?.message || extractValidationMessage(err) || err.message || 'Failed to add project'
        throw err
      } finally {
        this.loading = false
      }
    },

   
    async updateProjectRemote(id, payload) {
      this.loading = true
      this.error = null
      try {
        const res = await api.patch(`/projects/${id}`, payload) 
        const updated = res.data
        const idx = this.projects.findIndex(p => p.id === id)
        if (idx !== -1) this.projects.splice(idx, 1, updated)
        return updated
      } catch (err) {
        this.error = err.response?.data?.message || extractValidationMessage(err) || err.message || 'Failed to update project'
        throw err
      } finally {
        this.loading = false
      }
    },

   
    async removeProjectRemote(id) {
      this.loading = true
      this.error = null
      try {
        await api.delete(`/projects/${id}`)
        this.projects = this.projects.filter(p => p.id !== id)
        return true
      } catch (err) {
        this.error = err.response?.data?.message || err.message || 'Failed to delete project'
        throw err
      } finally {
        this.loading = false
      }
    },

    // =========================
    // ASSIGN USER (POST /projects/:id/assign)
    // body: { userId }
    // =========================
    async assignUser(projectId, userId) {
      this.loading = true
      this.error = null
      try {
        const res = await api.post(`/projects/${projectId}/assign`, { userId })
        const updated = res.data
        const idx = this.projects.findIndex(p => p.id === projectId)
        if (idx !== -1) this.projects.splice(idx, 1, updated)
        return updated
      } catch (err) {
        this.error = err.response?.data?.message || err.message || 'Failed to assign user'
        throw err
      } finally {
        this.loading = false
      }
    },

    // =========================
    // UNASSIGN USER (DELETE /projects/:id/unassign/:userId)
    // =========================
    async unassignUser(projectId, userId) {
      this.loading = true
      this.error = null
      try {
        const res = await api.delete(`/projects/${projectId}/unassign/${userId}`)
        const updated = res.data
        const idx = this.projects.findIndex(p => p.id === projectId)
        if (idx !== -1) this.projects.splice(idx, 1, updated)
        return updated
      } catch (err) {
        this.error = err.response?.data?.message || err.message || 'Failed to unassign user'
        throw err
      } finally {
        this.loading = false
      }
    }
  }
})

// --- مساعدة صغيرة: محاولة استخراج رسائل Validation إن كانت موجودة في res.data.errors ---
function extractValidationMessage(err) {
  try {
    const data = err.response?.data
    if (!data) return null
    // مثال: { errors: { name: "Name required" } } أو رسالة نصية
    if (data.errors && typeof data.errors === 'object') {
      // اجمع الحقول في رسالة واحدة
      return Object.values(data.errors).flat().join(' | ')
    }
    if (data.message) return data.message
    return null
  } catch (e) {
    return null
  }
}
