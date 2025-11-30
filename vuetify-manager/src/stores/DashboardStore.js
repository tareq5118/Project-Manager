
import { defineStore } from 'pinia'
import axios from 'axios'
import api from '@/plugins/axios' 

export const useStatsStore = defineStore('stats', {
  state: () => ({
    totals: { totalProjects: 0, totalTasks: 0 },
    statusCounts: [],
    dailyStats: [],
  }),
  actions: {
    async fetchStats() {
      try {
        const res = await api.get('https://project-management-barakah.vercel.app/statistics')
        const d = res.data || {}
        this.totals.totalProjects = d.totalProjects || 0
        this.totals.totalTasks = d.totalTasks || 0
        this.statusCounts = Array.isArray(d.statusCounts) ? d.statusCounts : []
        this.dailyStats = Array.isArray(d.dailyStats) ? d.dailyStats : []
        return true
      } catch (err) {
        console.error('fetchStats error', err)
        throw err
      }
    }
  }
})

