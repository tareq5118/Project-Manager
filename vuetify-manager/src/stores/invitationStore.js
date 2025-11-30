import { defineStore } from 'pinia'
import api from '@/plugins/axios' 
export const useInvitationStore = defineStore('invitations', {
  state: () => ({
    invitations: [],
    isLoading: false,
    error: null
  }),

  getters: {
    all: (state) => state.invitations,
    getById: (state) => (id) => state.invitations.find(i => i.id === id) ?? null,
    byStatus: (state) => (status) => state.invitations.filter(i => i.status === status)
  },

  actions: {
    async fetchInvitations() {
      this.isLoading = true
      this.error = null
      try {
        const res = await api.get('https://project-management-barakah.vercel.app/invitations')
        this.invitations = Array.isArray(res.data) ? res.data : []
        return this.invitations
      } catch (err) {
        this.error = err?.response?.data?.message || 'فشل جلب الدعوات'
        console.error('API GET /invitations error:', err)
        throw err
      } finally {
        this.isLoading = false
      }
    },

    async sendInvitation(payload) {
      this.isLoading = true
      this.error = null
      try {
        const body = { receiverId: payload.receiverId, projectId: payload.projectId }
        const res = await api.post('https://project-management-barakah.vercel.app/invitations', body)
        const newInv = res.data
        if (newInv) this.invitations.unshift(newInv)
        return newInv
      } catch (err) {
        this.error = err?.response?.data?.message || 'فشل إرسال الدعوة'
        console.error('API POST /invitations error:', err)
        throw err
      } finally {
        this.isLoading = false
      }
    },

    async approveInvitation(invitationId) {
      this.isLoading = true
      this.error = null
      try {
        const res = await api.patch(`https://project-management-barakah.vercel.app/invitations/${invitationId}/approve`)
        const idx = this.invitations.findIndex(i => i.id === invitationId)
        if (idx !== -1) this.invitations.splice(idx, 1, { ...this.invitations[idx], ...res.data })
        return res.data
      } catch (err) {
        this.error = err?.response?.data?.message || `فشل قبول الدعوة ${invitationId}`
        console.error(`API PATCH /invitations/${invitationId}/approve error:`, err)
        throw err
      } finally {
        this.isLoading = false
      }
    },

    async rejectInvitation(invitationId) {
      this.isLoading = true
      this.error = null
      try {
        const res = await api.patch(`https://project-management-barakah.vercel.app/invitations/${invitationId}/reject`)
        const idx = this.invitations.findIndex(i => i.id === invitationId)
        if (idx !== -1) this.invitations.splice(idx, 1, { ...this.invitations[idx], ...res.data })
        return res.data
      } catch (err) {
        this.error = err?.response?.data?.message || `فشل رفض الدعوة ${invitationId}`
        console.error(`API PATCH /invitations/${invitationId}/reject error:`, err)
        throw err
      } finally {
        this.isLoading = false
      }
    },

    async removeInvitation(invitationId) {
      this.isLoading = true
      this.error = null
      try {
        await api.delete(`/invitations/${invitationId}`)
        this.invitations = this.invitations.filter(i => i.id !== invitationId)
        return true
      } catch (err) {
        this.error = err?.response?.data?.message || `فشل حذف الدعوة ${invitationId}`
        console.error(`API DELETE /invitations/${invitationId} error:`, err)
        throw err
      } finally {
        this.isLoading = false
      }
    }
  }
})
