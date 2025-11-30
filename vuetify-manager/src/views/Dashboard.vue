
<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12" md="4">
        <v-card class="pa-4 bg-success">
          <v-card-title>إجمالي المشاريع</v-card-title>
          <v-card-text class="display-1">{{ totals.totalProjects }}</v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card class="pa-4 bg-blue-darken-2">
          <v-card-title>إجمالي المهام</v-card-title>
          <v-card-text class="display-1">{{ totals.totalTasks }}</v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card >
          <v-card-title colo>حالة المهام</v-card-title>
          <v-card-text class="d-flex">
            <v-list  class="d-flex" >
              <v-list-item  v-for="(s, i) in statusCounts" :key="i">
                <v-list-item-content>
                  <v-list-item-title  >{{ s.status }}</v-list-item-title>
                </v-list-item-content>
                <v-list-item-action>
                  <v-chip small>{{ s.count }}</v-chip>
                </v-list-item-action>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="8">
        <v-card class="pa-4">
          <v-card-title>إحصائيات يومية (تم الانتهاء / تم الإنشاء)</v-card-title>
          <v-card-text>
            <canvas id="dailyChart" height="136"></canvas>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card class="pa-4">
          <v-card-title>توزيع الحالة</v-card-title>
          <v-card-text>
            <canvas id="statusChart" height="200"></canvas>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { Chart } from 'chart.js/auto'
import { mapState, mapActions } from 'pinia'
import { useStatsStore } from '@/stores/DashboardStore' 
export default {
  name: 'DashboardChartPinia',

  computed: {
    ...mapState(useStatsStore, ['totals', 'statusCounts', 'dailyStats'])
  },

  methods: {
    ...mapActions(useStatsStore, ['fetchStats']),

    initOrUpdateCharts() {
      const palette = ['#3f51b5', '#e91e63', '#ff9800', '#4caf50', '#9c27b0', '#2196f3', '#f44336']

      const labels = this.dailyStats.map(item => item.date)
      const finishedData = this.dailyStats.map(item => item.finished)
      const createdData = this.dailyStats.map(item => item.created)

      // daily chart (line + bar)
      if (!this._chartDaily) {
        const ctx = document.getElementById('dailyChart')
        if (!ctx) return
        this._chartDaily = new Chart(ctx, {
          type: 'bar',
          data: {
            labels,
            datasets: [
              {
                type: 'line',
                label: 'تم الانتهاء',
                data: finishedData,
                tension: 0.3,
                borderWidth: 2,
                backgroundColor: palette[0],
                yAxisID: 'y',
              },
              {
                type: 'bar',
                label: 'تم الإنشاء',
                data: createdData,
                backgroundColor: palette[1],
                yAxisID: 'y',
              },
            ],
          },
          options: {
            responsive: true,
            scales: { x: { stacked: false }, y: { beginAtZero: true } },
          },
        })
      } else {
        this._chartDaily.data.labels = labels
        this._chartDaily.data.datasets[0].data = finishedData
        this._chartDaily.data.datasets[1].data = createdData
        this._chartDaily.update()
      }

      // status pie
      const statusLabels = this.statusCounts.map(s => s.status)
      const statusValues = this.statusCounts.map(s => s.count)
      const statusColors = statusLabels.map((_, i) => palette[i % palette.length])

      if (!this._chartStatus) {
        const ctx2 = document.getElementById('statusChart')
        if (!ctx2) return
        this._chartStatus = new Chart(ctx2, {
          type: 'pie',
          data: { labels: statusLabels, datasets: [{ data: statusValues, backgroundColor: statusColors }] },
          options: { responsive: true }
        })
      } else {
        this._chartStatus.data.labels = statusLabels
        this._chartStatus.data.datasets[0].data = statusValues
        this._chartStatus.update()
      }
    }
  },

  async mounted() {
    try {
      await this.fetchStats()
      this.initOrUpdateCharts()
    } catch (err) {
      console.error('Mounted fetch/update failed', err)
    }
  },
}
</script>

<style scoped>
.display-1 { font-size: 2.25rem; font-weight: 600; }
</style>
