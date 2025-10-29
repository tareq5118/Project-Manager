import { defineStore } from 'pinia'

/**
 * mapStatus: خريطة بين statusId (من الباك) والمفتاح النصي للعرض في الـKanban
 * يمكنك تعديل القيم (مثلاً لو الباك يعطي أسماء مختلفة)
 */
const mapStatus = {
  1: 'todo',
  2: 'inprogress',
  3: 'inreview',
  4: 'done'
}

const reverseStatus = {
  todo: 1,
  inprogress: 2,
  inreview: 3,
  done: 4
}

export const useKanbanStore = defineStore('kanban', {
  state: () => ({
    tasks: [
      // مثال مهام أولية بصيغة جديدة
      {
        id: 1,
        name: 'Design homepage mockup',
        description: 'Create a modern homepage design with hero section',
        startDate: '2025-01-15',
        endDate: '2025-01-20',
        projectId: 1,
        userId: 2,
        statusId: 1,
        createdAt: '2025-01-15T10:00:00Z',
        updatedAt: '2025-01-15T10:00:00Z'
      },
      // مهام إضافية مثال
      {
        id: 2,
        name: 'Develop authentication',
        description: 'Implement JWT auth',
        startDate: '2025-01-10',
        endDate: '2025-01-25',
        projectId: 1,
        userId: 3,
        statusId: 2,
        createdAt: '2025-01-10T09:00:00Z',
        updatedAt: '2025-01-12T12:00:00Z'
      }
    ],
    nextId: 3
  }),

  getters: {
    // إرجاع مهام حسب المفتاح النصي للحالة (todo, inprogress, inreview, done)
    tasksByStatus: (state) => (statusKey) => {
      const statusId = reverseStatus[statusKey] ?? null
      if (statusId === null) return []
      return state.tasks.filter(t => t.statusId === statusId)
    },

    // عدد المهام لكل حالة
    countByStatus: (state) => (statusKey) => {
      const statusId = reverseStatus[statusKey] ?? null
      if (statusId === null) return 0
      return state.tasks.filter(t => t.statusId === statusId).length
    },

    // جلب مهمة حسب id
    getById: (state) => (id) => state.tasks.find(t => t.id === id) || null
  },

  actions: {
    // مساعدة داخلية لتحويل payload إلى كائن مهمة مكتمل
    _buildTask(payload = {}) {
      const now = new Date().toISOString()
      const id = payload.id ?? this.nextId++
      return {
        id,
        name: payload.name || 'Untitled Task',
        description: payload.description || '',
        startDate: payload.startDate || null,
        endDate: payload.endDate || null,
        projectId: payload.projectId ?? null,
        userId: payload.userId ?? null,
        statusId: payload.statusId ?? reverseStatus.todo,
        createdAt: payload.createdAt || now,
        updatedAt: payload.updatedAt || now
      }
    },

    // إضافة مهمة (محلي)
    addTask(payload) {
      const task = this._buildTask(payload)
      // نضع المهمة الجديدة في بداية المصفوفة لإظهارها أولاً
      this.tasks.unshift(task)
      return task
    },

    // تحديث المهمة حسب id (يرجع المهمة المحدثة أو null إن لم توجد)
    updateTask(id, payload) {
      const idx = this.tasks.findIndex(t => t.id === id)
      if (idx === -1) return null
      const prev = this.tasks[idx]
      const updated = {
        ...prev,
        ...payload,
        // إذا تم تمرير statusKey بدلاً من statusId، نقوم بالتحويل
        statusId: payload.statusId ?? (payload.statusKey ? (reverseStatus[payload.statusKey] ?? prev.statusId) : prev.statusId),
        updatedAt: new Date().toISOString()
      }
      // استبدال عنصر بطريقة immutable-ish
      this.tasks = [
        ...this.tasks.slice(0, idx),
        updated,
        ...this.tasks.slice(idx + 1)
      ]
      return updated
    },

    // حذف مهمة
    removeTask(id) {
      const before = this.tasks.length
      this.tasks = this.tasks.filter(t => t.id !== id)
      return this.tasks.length < before
    },

    // نقل المهمة يمين/يسار: direction = 'right' | 'left'
    moveTask(id, direction) {
      const order = [1, 2, 3, 4] // statusId order مطابق mapStatus keys
      const idx = this.tasks.findIndex(t => t.id === id)
      if (idx === -1) return null
      const current = this.tasks[idx]
      const pos = order.indexOf(current.statusId)
      if (pos === -1) return current

      let newPos = pos
      if (direction === 'right') newPos = Math.min(order.length - 1, pos + 1)
      else if (direction === 'left') newPos = Math.max(0, pos - 1)

      if (newPos === pos) return current

      const updated = { ...current, statusId: order[newPos], updatedAt: new Date().toISOString() }
      this.tasks.splice(idx, 1, updated)
      return updated
    },

    // إعادة تهيئة (مثال)
    resetDemo(tasks = []) {
      this.tasks = Array.isArray(tasks) ? tasks : []
      this.nextId = this.tasks.length ? Math.max(...this.tasks.map(t => t.id)) + 1 : 1
    }
  }
})