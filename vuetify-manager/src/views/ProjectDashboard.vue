<template>
  <v-app>
    <v-navigation-drawer v-model="drawer" app width="256">
      <v-list dense>

        <v-list-item v-for="(item,i) in navItems" :key="i">
          <v-list-item-icon><span class="material-symbols-outlined">{{ item.icon }}</span></v-list-item-icon>
          <v-list-item-content><v-list-item-title>{{ item.title }}</v-list-item-title></v-list-item-content>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-app-bar app dense>
      <v-btn icon @click="drawer = !drawer" class="d-md-none">
        <span class="material-symbols-outlined">menu</span>
      </v-btn>
      <v-toolbar-title>Projects Dashboard</v-toolbar-title>
      <v-spacer />
      <v-btn color="primary" dark @click="dialog=true">
        <span class="material-symbols-outlined">add_circle</span>
        <span class="ml-2">Create New Project</span>
      </v-btn>

    </v-app-bar>

    <v-main>
      <v-container fluid class="pa-6">
        <!-- Filters -->
        <v-row>
          <v-col cols="12" md="3">
            <v-text-field v-model="filters.search" label="Filter by Name" clearable prepend-inner-icon="search" />
          </v-col>

          <v-col cols="12" md="3">
            <v-select v-model="filters.status" :items="statusOptions" label="Filter by Status" clearable />
          </v-col>

          <v-col cols="12" md="3">
            <v-menu v-model="startMenu" :close-on-content-click="false" offset-y>
              <template #activator="{ props }">
                <v-text-field v-bind="props" v-model="filters.startDate" label="Start Date" readonly />
              </template>
              <v-date-picker v-model="filters.startDate" @input="startMenu = false" />
            </v-menu>
          </v-col>

          <v-col cols="12" md="3">
            <v-menu v-model="endMenu" :close-on-content-click="false" offset-y>
              <template #activator="{ props }">
                <v-text-field v-bind="props" v-model="filters.endDate" label="End Date" readonly />
              </template>
              <v-date-picker v-model="filters.endDate" @input="endMenu = false" />
            </v-menu>
          </v-col>
        </v-row>

        <!-- Data Table -->
        <v-card class="mt-4">
          <v-data-table :headers="headers.text" :items="filteredProjects" item-key="name" dense>
            <template #item.status="{ item }">
              <v-chip :color="statusChipColor(item.status)" small>{{ item.status }}</v-chip>
            </template>

            <template #item.dueDate="{ item }">
              {{ item.dueDate }}  
            </template>

            <template #no-data>
              <v-alert type="info">لا توجد مشاريع مطابقة.</v-alert>
            </template>
          </v-data-table>
        </v-card>
      </v-container>
      <CreateProjectDialog v-model="dialog" @saved="onSaved" />

    </v-main>
  </v-app>
</template>

<script>
import { useProjectStore } from '../stores/ProjectStore'

export default {
  name: 'ProjectDashboard',
  data() {
    return {
      drawer: true,
      dialog: false,
      navItems: [
        { title: 'Projects', icon: '' },
        { title: 'Tasks', icon: '' },
        { title: 'Analytics', icon: '' },
        { title: 'Settings', icon: '' }
      ],
      filters: {
        search: '',
        status: null,
        startDate: null,
        endDate: null
      },
      startMenu: false,
      endMenu: false,
      headers: [
        { text: 'Project Name', value: 'name' },
        { text: 'Description', value: 'description' },
        { text: 'Due Date', value: 'dueDate' },
        { text: 'Task Count', value: 'tasks', align: 'center' },
        { text: 'Status', value: 'status', align: 'center' }
      ],
      statusOptions: ['All', 'Active', 'Inactive', 'Overdue']
    }
  },
  created() {
    // استدعاء الـstore في Options API
    this.projectStore = useProjectStore()
  },
  computed: {
    // مشاريع مفلترة عبر getter في الـstore
    filteredProjects() {
      return
       this.projectStore.filtered(
        this.filters.search,
        this.filters.status,
        this.filters.startDate,
        this.filters.endDate
      )
    }
  },
  methods: {
    statusChipColor(status) {
      if (status === 'Active') return 'green lighten-4'
      if (status === 'Overdue') return 'red lighten-4'
      return 'grey lighten-3'
    },
    onCreate() {
      // مثال: إضافة مشروع dummy عن طريق الـstore
      const today = new Date().toISOString().slice(0, 10)
      this.projectStore.addProject({
        name: `New Project ${Math.floor(Math.random()*1000)}`,
        description: 'Created from dashboard',
        dueDate: today,
        tasks: 0,
        status: 'Active'
      })
      
    },
      onSaved(project) {
    console.log('New project added:', project) 
  },
  }
}
</script>

<style scoped>
.material-symbols-outlined {
  font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
}
</style>