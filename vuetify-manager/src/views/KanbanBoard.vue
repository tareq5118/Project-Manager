<template>
  <v-app>
    <!-- Desktop permanent drawer (يظهر فقط عند lg وما فوق عبر display.lgAndUp) -->
    <!-- <v-navigation-drawer
      app
      permanent
      width="260"
      class="pa-3"
      v-if="display.lgAndUp"
    >
      <div class="pa-2">
        <div class="text-h6 font-weight-bold" style="color: #007BFF">Project Vue</div>
      </div>

      <v-list dense nav>
        <v-list-item>
          <v-list-item-icon><v-icon>mdi-view-dashboard</v-icon></v-list-item-icon>
          <v-list-item-title>Dashboard</v-list-item-title>
        </v-list-item>

        <v-list-item active>
          <v-list-item-icon><v-icon color="primary">mdi-view-kanban</v-icon></v-list-item-icon>
          <v-list-item-title class="text--primary">Kanban Board</v-list-item-title>
        </v-list-item>

        <v-list-item>
          <v-list-item-icon><v-icon>mdi-cog</v-icon></v-list-item-icon>
          <v-list-item-title>Settings</v-list-item-title>
        </v-list-item>
      </v-list>

      <div class="mt-auto pa-3">
        <div class="text-caption">© 2025 Project Vue</div>
      </div>
    </v-navigation-drawer> -->

    <!-- mobile/temporary drawer (يُستخدم عندما لا تكون lgAndUp) -->
    <!-- <v-navigation-drawer
      app
      temporary
      v-model="drawer"
      class="pa-3"
      v-else
    >
      <div class="pa-2">
        <div class="text-h6 font-weight-bold" style="color: #007BFF">Project Vue</div>
      </div>

      <v-list dense nav>
        <v-list-item>
          <v-list-item-icon><v-icon>mdi-view-dashboard</v-icon></v-list-item-icon>
          <v-list-item-title>Dashboard</v-list-item-title>
        </v-list-item>

        <v-list-item active>
          <v-list-item-icon>
            <v-icon color="primary">mdi-view-kanban</v-icon>
            </v-list-item-icon>
          <v-list-item-title class="text--primary">Kanban Board</v-list-item-title>
        </v-list-item>

        <v-list-item>
          <v-list-item-icon><v-icon>mdi-cog</v-icon></v-list-item-icon>
          <v-list-item-title>Settings</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer> -->

    <!-- App bar -->
    <v-app-bar app color="white" elevation="1">
      <!-- يظهر زر الnav-icon على الموبايل -->
      <v-app-bar-nav-icon @click="drawer = !drawer" v-if="!display.lgAndUp" />
      <v-toolbar-title>Kanban Board</v-toolbar-title>

      <v-spacer />
      <v-btn color="primary" dark @click="openNewTask">
        <v-icon left>mdi-plus</v-icon>
        New Task
      </v-btn>
    </v-app-bar>

    <!-- Main content: board -->
    <v-main>
      <v-container fluid class="py-6">
        <v-row class="flex-nowrap" style="overflow-x:auto;">
          <v-col
            v-for="col in columns"
            :key="col.key"
            class="flex-shrink-0"
          >
            <v-card :class="col.headerClass" class="d-flex flex-column" height="100%">
              <v-card-title class="d-flex justify-space-between align-center">
                <div>
                  <div class="text-subtitle-1 font-weight-bold" :style="{ color: col.textColor }">
                    {{ col.title }}
                  </div>
                </div>
                <v-chip small>{{ countBy(col.key) }}</v-chip>
              </v-card-title>

              <v-divider />

              <v-card-text class="pa-3" style="max-height: 64vh; overflow-y:auto;">
                <v-sheet v-for="task in tasksBy(col.key)" :key="task.id" class="mb-3">
                  <v-card :elevation="2" :class="taskCardClass(task)" class="pa-3">
                    <div class="d-flex justify-space-between align-start">
                      <div>
                        <div class="font-weight-bold">{{ task.name }}</div>
                        <div class="text-caption grey--text">{{ task.description }}</div>
                        <div class="text-caption grey--text">Project: {{ task.projectId }} • User: {{ task.userId }}</div>
                      </div>

                      <div class="d-flex flex-column align-end">
                        <v-icon v-if="isOverdue(task)" color="red" title="Overdue">mdi-alert-circle</v-icon>
                        <div class="text-caption grey--text">
                          {{ formatDate(task.startDate) }} • End {{ formatDate(task.endDate) }}
                        </div>
                      </div>
                    </div>

                    <div class="d-flex justify-space-between align-center mt-3">
                      <div class="d-flex gap-2">
                        <v-btn icon small @click="move(task.id, 'left')"><v-icon>mdi-chevron-left</v-icon></v-btn>
                        <v-btn icon small @click="move(task.id, 'right')"><v-icon>mdi-chevron-right</v-icon></v-btn>
                      </div>

                      <div class="d-flex gap-2">
                        <v-btn icon small @click="editTask(task)"><v-icon>mdi-pencil</v-icon></v-btn>
                        <v-btn icon small color="red" @click="deleteTask(task.id)"><v-icon>mdi-delete</v-icon></v-btn>
                      </div>
                    </div>
                  </v-card>
                </v-sheet>

                <div v-if="tasksBy(col.key).length === 0" class="text-center grey--text">No items</div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>

    <!-- Dialog لإضافة/تعديل مهمة -->
    <v-dialog v-model="dialog" max-width="640px">
      <v-card>
        <v-card-title>
          <span class="text-h6">{{ editingTask ? 'Edit Task' : 'New Task' }}</span>
          <v-spacer />
          <v-btn icon @click="closeDialog"><v-icon>mdi-close</v-icon></v-btn>
        </v-card-title>

        <v-card-text>
          <v-form ref="form" v-model="valid" lazy-validation>
            <v-text-field v-model="form.name" :rules="[v => !!v || 'Name is required']" label="Name" required />
            <v-textarea v-model="form.description" label="Description" rows="3" />
            <v-row>
              <v-col cols="12" md="6">
                <v-text-field v-model="form.startDate" label="Start Date" type="date" />
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field v-model="form.endDate" label="End Date" type="date" />
              </v-col>
            </v-row>

            <v-row>
              <v-col cols="12" md="6">
                <v-text-field v-model="form.projectId" label="Project ID" type="number" />
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field v-model="form.userId" label="User ID" type="number" />
              </v-col>
            </v-row>

            <v-select v-model="form.statusKey" :items="statusOptions" item-text="text" item-value="value" label="Status" />
          </v-form>
        </v-card-text>

        <v-card-actions class="justify-end">
          <v-btn text @click="closeDialog">Cancel</v-btn>
          <v-btn color="primary" :disabled="!valid" @click="saveTask">{{ editingTask ? 'Save' : 'Create' }}</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Snackbar -->
    <v-snackbar v-model="snackbar" timeout="2500" top right>
      {{ snackbarText }}
      <template #action>
        <v-btn text @click="snackbar = false">Close</v-btn>
      </template>
    </v-snackbar>
  </v-app>
</template>

<script>
/*
  ملاحظة مهمة:
  - هذا الملف يفترض أنك مركب Vuetify 3 في main.js (app.use(vuetify))
  - ويستخدم Pinia store الموجود في '@/stores/kanbanStore'
  - تأكد من استيراد '@mdi/font/css/materialdesignicons.css' في main.js ليعمل MDI icons
*/
import { useKanbanStore } from '@/stores/kanbanStore'
import { useDisplay } from 'vuetify'

export default {
  name: 'KanbanBoard',

  // استخدام useDisplay داخل setup وإرجاعه ليصبح متاحًا في التمبلت
  setup() {
    const display = useDisplay()
    return { display }
  },

  data() {
    return {
      drawer: true,
      dialog: false,
      valid: false,
      editingTask: null,
      form: {
        id: null,
        name: '',
        description: '',
        startDate: '',
        endDate: '',
        projectId: null,
        userId: null,
        statusKey: 'todo' // يستخدم المفتاح النصي، يتم تحويله عند الحفظ
      },
      snackbar: false,
      snackbarText: '',
      statusOptions: [
        { text: 'To Do', value: 'todo' },
        { text: 'In Progress', value: 'inprogress' },
        { text: 'In Review', value: 'inreview' },
        { text: 'Done', value: 'done' }
      ],
      columns: [
        { key: 'todo', title: 'To Do', headerClass: 'bg-grey lighten-4', textColor: '#111' },
        { key: 'inprogress', title: 'In Progress', headerClass: 'bg-blue lighten-3', textColor: '#fff' },
        { key: 'inreview', title: 'In Review', headerClass: 'bg-teal lighten-2', textColor: '#fff' },
        { key: 'done', title: 'Done', headerClass: 'bg-green lighten-2', textColor: '#fff' }
      ]
    }
  },

  computed: {
    store() {
      return useKanbanStore()
    }
  },

  methods: {
    tasksBy(key) {
      return this.store.tasksByStatus(key)
    },
    countBy(key) {
      return this.store.countByStatus(key)
    },
    formatDate(d) {
      if (!d) return '-'
      return d
    },
    isOverdue(task) {
      if (!task.endDate) return false
      const due = new Date(task.endDate)
      const now = new Date()
      return due < now && task.statusId !== 4 // 4 => done
    },
    taskCardClass(task) {
      return this.isOverdue(task) ? 'border-left-4 red--text' : ''
    },
    openNewTask() {
      this.resetForm()
      this.editingTask = null
      this.dialog = true
      this.$nextTick(() => { if (this.$refs.form) this.$refs.form.resetValidation() })
    },
    editTask(task) {
      this.editingTask = task.id
      // نعبّي الفورم بالهيكل الجديد — نحول statusId إلى statusKey للـselect
      const statusKey = this._statusKeyFromId(task.statusId)
      this.form = {
        id: task.id,
        name: task.name,
        description: task.description,
        startDate: task.startDate,
        endDate: task.endDate,
        projectId: task.projectId,
        userId: task.userId,
        statusKey
      }
      this.dialog = true
      this.$nextTick(() => { if (this.$refs.form) this.$refs.form.resetValidation() })
    },
    closeDialog() {
      this.dialog = false
      this.resetForm()
    },
    resetForm() {
      this.form = { id: null, name: '', description: '', startDate: '', endDate: '', projectId: null, userId: null, statusKey: 'todo' }
      this.valid = false
    },
    async saveTask() {
      const formRef = this.$refs.form
      if (formRef && !formRef.validate()) return

      // تحويل statusKey إلى statusId قبل الحفظ
      const payload = {
        name: this.form.name,
        description: this.form.description,
        startDate: this.form.startDate || null,
        endDate: this.form.endDate || null,
        projectId: this.form.projectId ? Number(this.form.projectId) : null,
        userId: this.form.userId ? Number(this.form.userId) : null,
        statusId: this._statusIdFromKey(this.form.statusKey)
      }

      if (this.editingTask) {
        const updated = this.store.updateTask(this.form.id, payload)
        this.snackbarText = updated ? 'Task updated' : 'Update failed'
      } else {
        const created = this.store.addTask(payload)
        this.snackbarText = created ? 'Task created' : 'Create failed'
      }

      this.snackbar = true
      this.dialog = false
      this.resetForm()
    },
    move(id, dir) {
      const res = this.store.moveTask(id, dir === 'right' ? 'right' : 'left')
      if (res) {
        this.snackbarText = 'Task moved'
        this.snackbar = true
      }
    },
    deleteTask(id) {
      if (!confirm('Are you sure you want to delete this task?')) return
      const ok = this.store.removeTask(id)
      this.snackbarText = ok ? 'Task deleted' : 'Delete failed'
      this.snackbar = true
    },

    // --- مساعدات لتحويل statusId <-> statusKey
    _statusKeyFromId(id) {
      if (id === 1) return 'todo'
      if (id === 2) return 'inprogress'
      if (id === 3) return 'inreview'
      if (id === 4) return 'done'
      return 'todo'
    },
    _statusIdFromKey(key) {
      if (key === 'todo') return 1
      if (key === 'inprogress') return 2
      if (key === 'inreview') return 3
      if (key === 'done') return 4
      return 1
    }
  }
}
</script>

<style scoped>
.v-application {
  font-family: 'Manrope', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial;
}
.border-left-4 {
  border-left-width: 4px !important;
  border-left-color: #E53935 !important;
}
</style>