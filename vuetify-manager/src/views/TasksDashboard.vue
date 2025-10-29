<template>
  <v-container fluid class="pa-4">
    <h2 class="mb-4">Task Dashboard</h2>
    
    <v-toolbar flat color="transparent">
      <v-toolbar-title class="font-weight-bold">Project Tasks (ID: {{ currentProjectId }})</v-toolbar-title>
      <v-spacer></v-spacer>
      <v-btn color="primary" @click="isTaskDialogVisible = true">
        <v-icon start>mdi-plus</v-icon>
        Add Task
      </v-btn>
    </v-toolbar>

    <div v-if="isLoading" class="text-center pa-10">
        <v-progress-circular indeterminate color="primary" size="40"></v-progress-circular>
        <p class="mt-3 text-primary">Loading project data...</p>
    </div>
    <v-alert v-else-if="error" type="error" class="my-4">
        Error loading tasks: {{ error }}
    </v-alert>

    <v-row v-else class="mt-4" no-gutters>
      <v-col 
        v-for="status in availableStatuses" 
        :key="status.id" 
        cols="12" 
        md="4" 
        class="pa-2"
      >
        <v-card :elevation="3" :color="status.color + '10'" class="rounded-lg">
          <v-card-title class="d-flex align-center text-subtitle-1" :style="{ borderBottom: `4px solid ${status.color}` }">
            <span class="font-weight-bold mr-2">{{ status.name }}</span>
            <v-chip 
                size="small" 
                :color="status.color" 
                text-color="white"
            >
                {{ taskStore.tasksGroupedByStatus[status.name]?.tasks.length || 0 }}
            </v-chip>
          </v-card-title>

          <v-card-text style="min-height: 200px;">
            <template v-if="taskStore.tasksGroupedByStatus[status.name]?.tasks.length">
                <v-card 
                  v-for="task in taskStore.tasksGroupedByStatus[status.name].tasks" 
                  :key="task.id" 
                  class="mb-3 task-card" 
                  @click="editTask(task)"
                >
                  <v-card-title class="text-subtitle-1 pb-1">
                    {{ task.name }}
                  </v-card-title>
                  <v-card-text class="py-1 text-medium-emphasis">
                    <p class="text-caption">Due: {{ task.endDate }}</p>
                    <p class="text-caption">Assigned: {{ task.user.name }}</p> 
                  </v-card-text>
                  <v-divider></v-divider>
                  <v-card-actions>
                    <v-chip size="small" variant="flat" :color="status.color">{{ status.name }}</v-chip>
                  </v-card-actions>
                </v-card>
            </template>
            <p v-else class="text-center mt-5 text-medium-emphasis text-caption">No tasks here yet.</p>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>

  <TaskCreateEditDialog v-model="isTaskDialogVisible" :task-data="selectedTask" />
</template>

<script>
import { mapState,mapActions } from 'pinia';
import { useTaskStore } from '@/stores/TaskStore';
import { useStutusStore } from '@/stores/taskStatusStore';
// import TaskCreateEditDialog from '@/components/dialogs/TaskCreateEditDialog.vue'; 

export default {
//   components: {
//     TaskCreateEditDialog,
//   },
  computed: {
    ...mapState(useTaskStore, ['tasksGroupedByStatus', 'isLoading', 'error']),
    ...mapState(useStutusStore, {
        statuses: 'statuses', 
        getTaskStatusColor: 'getColorById'
    }),
  data() {
    return {
      isTaskDialogVisible: false,

      selectedTask:{},
      currentPojectId:1
    };
  },
  methods: {
    ...mapActions(useTaskStore,['fetchTasksByProject']),
    ...mapActions(useStutusStore,['fetchStatues']),
loadDashboardData(){
    this.fetchStatues();
    this.fetchTasksByProject(this.currentPojectId)
},
    getTasksByStatus(statusId) {
      return this.dummyData.tasks.filter(task => task.statusId === statusId);
    },
  },
}}
</script>

<style scoped>
.task-card {
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}
.task-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}
</style>