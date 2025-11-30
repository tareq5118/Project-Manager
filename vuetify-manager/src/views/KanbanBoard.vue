<template>
  <v-app>
    <v-app-bar color="white" elevation="1">
      <v-app-bar-nav-icon @click="drawer = !drawer" v-if="!display.lgAndUp" />
      <v-toolbar-title>Kanban Board</v-toolbar-title>
      <v-spacer />
      <v-btn color="primary" @click="openNewTask">
        <v-icon left>mdi-plus</v-icon>
        New Task
      </v-btn>
    </v-app-bar>

    <v-main>
      <v-container fluid class="py-6">
        <v-row class="flex-nowrap" style="overflow-y: auto">
          <v-col
            v-for="col in columns"
            :key="col.key"
            class="flex-shrink-0"
            style="min-width: 300px"
          >
            <v-card class="d-flex flex-column" height="100% "
            :style="{ backgroundColor: col.color }"
            >
              <v-card-title class="d-flex justify-space-between align-center " 
            :style="{ backgroundColor: col.color }"
              >
                <div>
                  <div class="text-subtitle-1 font-weight-bold">
                    {{ col.title }}
                  </div>
                </div>
                <v-chip small>{{ countBy(col.key) }}</v-chip>
              </v-card-title>

              <v-divider />

              <v-card-text
                class="pa-3"
                style="max-height: 64vh; overflow-y: auto"
              >
                <div v-if="isLoading" class="text-center my-6">
                  Loading tasks...
                </div>

                <v-sheet
                  v-for="task in tasksBy(col.key)"
                  :key="task.id"
                  class="mb-3"
                >
                  <v-card elevation="2" class="pa-3">
                    <div class="d-flex justify-space-between">
                      <div>
                        <div class="font-weight-bold">{{ task.name }}</div>
                        <div class="text-caption grey--text">
                          {{ task.description }}
                        </div>
                        <div class="text-caption grey--text">
                          Project: {{ task.projectId }} • User:
                          {{ task.userId }}
                        </div>
                      </div>
                      <div class="text-right">
                        <!-- <v-icon v-if="isOverdue(task)" color="red">mdi-alert-circle</v-icon> -->
                        <!-- <div class="text-caption grey--text">{{ formatDate(task.startDate) }} • End {{ formatDate(task.endDate) }}</div> -->
                      </div>
                    </div>

                    <div class="d-flex justify-space-between align-center mt-3">
                      <div>
                        <v-btn
                          icon
                          small
                          @click="move(task.id, 'left')"
                          :disabled="isFirstCol(task.statusId)"
                          ><v-icon>mdi-chevron-left</v-icon></v-btn
                        >
                        <v-btn
                          icon
                          small
                          @click="move(task.id, 'right')"
                          :disabled="isLastCol(task.statusId)"
                          ><v-icon>mdi-chevron-right</v-icon></v-btn
                        >
                      </div>

                      <div>
                        <v-btn icon small @click="editTask(task)"
                          ><v-icon>mdi-pencil</v-icon></v-btn
                        >
                        <v-btn
                          icon
                          small
                          class="bg-red-darken-1 mx-2"
                          @click="deleteTask(task.id)"
                          ><v-icon>mdi-delete</v-icon></v-btn
                        >
                      </div>
                    </div>
                  </v-card>
                </v-sheet>

                <div
                  v-if="!isLoading && tasksBy(col.key).length === 0"
                  class="text-center grey--text"
                >
                  No items
                </div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>

     <task-dialog
      :key="dialogKey"
      :show="dialog"
      :task="form"
      :project-id="projectId"
      :status-options="statusOptions"
      @close="closeDialog"
      @save="onDialogSave"
        v-model="dialog"
  :model-task="form"

    /> 
    <!-- <task-dialog
  v-model="dialog"
  :model-task="form"
  :status-options="statusOptions"
  @save="onDialogSave"
/> -->

    <v-snackbar v-model="snackbar" timeout="2500" top right
      >{{ snackbarText }}
      <template #action
        ><v-btn text @click="snackbar = false">Close</v-btn></template
      >
    </v-snackbar>
  </v-app>
</template>

<script>
import TaskDialog from "@/components/Tasks/TaskDialog.vue";
import { useDisplay } from "vuetify";
import { useKanbanStore } from "@/stores/kanbanStore";
import { mapState, mapActions } from "pinia";
import router from "@/router";

export default {
  name: "KanbanBoard",
  components: { TaskDialog },

  props: { projectIdProp: { type: [Number, String], required: false } },

  setup() {
    const display = useDisplay();
    return { display };
  },

  data() {
    return {
      // drawer: false,
      dialog: false,
      dialogKey: 0,
      valid: false,
      editingTask: null,
      form: {
        id: null,
        name: "",
        description: "",
        startDate: "",
        endDate: "",
        projectId: null,
        userId: null,
        statusKey: "todo",
      },
      snackbar: false,
      snackbarText: "",
      statusOptions: [
        { text: "To Do", value: "todo" },
        { text: "In Progress", value: "inprogress" },
        { text: "In Review", value: "inreview" },
        { text: "Done", value: "done" },
      ],
    columns: [
  { key: "todo", title: "To Do", color: "#BBDEFB" },        // أزرق هادئ - للمهام الجديدة
  { key: "inprogress", title: "In Progress", color: "#FFE082" }, // أصفر فاتح - يدل على العمل الجاري
  { key: "inreview", title: "In Review", color: "#CE93D8" }, // بنفسجي ناعم - للمراجعة
  { key: "done", title: "Done", color: "#A5D6A7" }          // أخضر مريح - للمهام المنجزة
]
    };
  },

  computed: {
    ...mapState(useKanbanStore, ["tasks", "isLoading", "error"]),

    projectId() {
      const projectId = Number(router.currentRoute.value.params.projectId);
      return projectId;
    },
  },

  methods: {
    // map actions (all CRUD in store)
    ...mapActions(useKanbanStore, {
      fetchTasks: "fetchTasks",
      createTask: "createTask",
      updateTask: "updateTask",
      deleteTask: "deleteTask",
      moveTask: "moveTask",
    }),

    // helpers
    statusKey(id) {
      if (id === 1) return "todo";
      if (id === 2) return "inprogress";
      if (id === 3) return "inreview";
      if (id === 4) return "done";
      return "todo";
    },
    statusId(key) {
      if (key === "todo") return 1;
      if (key === "inprogress") return 2;
      if (key === "inreview") return 3;
      if (key === "done") return 4;
      return 1;
    },

    tasksBy(key) {
      const sid = this.statusId(key);
      if (!Array.isArray(this.tasks)) return [];
      return this.tasks.filter(
        (t) =>
          Number(t.statusId) === sid &&
          (this.projectId? Number(t.projectId) === Number(this.projectId) : true)
      );
    },

    countBy(key) {
      return this.tasksBy(key).length;
    },



    isFirstCol(statusId) {
      return Number(statusId) === 1;
    },
    isLastCol(statusId) {
      return Number(statusId) === 4;
    },

    // dialog handlers
    openNewTask() {
      this.resetForm();
      this.form.projectId = this.projectId || null;
      this.editingTask = null;
      this.dialogKey += 1;
      this.dialog = true;
    },

    editTask(task) {
      this.editingTask = task.id;
      this.form = {
        id: task.id,
        name: task.name,
        description: task.description,
        startDate: task.startDate,
        endDate: task.endDate,
        projectId: task.projectId,
        userId: task.userId,
        statusKey: this.statusKey(Number(task.statusId)),
      };
      this.dialogKey += 1;
      this.dialog = true;
    },

    closeDialog() {
      this.dialog = false;
      this.resetForm();
    },

    resetForm() {
      this.form = {
        id: null,
        name: "",
        description: "",
        startDate: "",
        endDate: "",
        projectId: this.projectId,
        userId: null,
        statusKey: "todo",
      };
      this.valid = false;
    },

    // save from dialog -> call store's create/update only
    // async onDialogSave(payload) {
    //   const toSend = {
    //     name: payload.name,
    //     description: payload.description,
    //     startDate: payload.startDate || null,
    //     endDate: payload.endDate || null,
    //     projectId: this.projectId,
    //     statusId: this.statusId(payload.statusKey),
    //   };
    //   try {
    //     if (payload.id) {
    //       await this.updateTask(payload.id, toSend);
    //       this.snackbarText = "Task updated";
    //     } else {
    //       await this.createTask(toSend);
    //       this.snackbarText = "Task created";
    //     }
    //     this.snackbar = true;
    //     this.dialog = false;
    //      try { await this.fetchTasks(this.projectId) } catch (e) { }
    //   } catch (err) {
    //     console.error("onDialogSave error", err);
    //     this.snackbarText = "Save failed";
    //     this.snackbar = true;
    //   }
    // },
    // async onDialogSave(payload) {
    //   const toSend = {
    //     id:payload.id||null,
    //     name: payload.name,
    //     description: payload.description || "",
    //     startDate: payload.startDate || null,
    //     endDate: payload.endDate || null,
    //     projectId: this.projectId,  
    //     userId: 1,
    //     statusId:1, 
    //   };

    //   try {
    //     if (toSend.id ) {
    //       await this.updateTask(id, toSend);
    //       this.snackbarText = "Task updated";
    //     } else {
    //       await this.createTask(toSend);
    //       this.snackbarText = "Task created";
    //     }
    //     this.snackbar = true;
    //     this.dialog = false;
    //     await this.fetchTasks(this.projectId);
    //   } catch (err) {
    //     // console.error("onDialogSave error", err);
    //     this.snackbarText = "Save failed";
    //     this.snackbar = true;
    //   }
    // },
    async onDialogSave(payload) {
    // id موجود لو تعديل
    const id = payload.id ?? null

    const toSend = {
      name: payload.name,
      description: payload.description || '',
      startDate: payload.startDate || null,
      endDate: payload.endDate || null,
      projectId: this.projectId,               // يؤخذ دائماً من الراوت/الأب
      userId: 1,                               // عدّله لاحقاً لجلب user حقيقي من auth store
      statusId: Number(this.statusId(payload.statusKey))
    }

    try {
      if (id) {
        // تحديث
        await this.updateTask(id, toSend)
        this.snackbarText = 'Task updated'
      } else {
        // إنشاء
        await this.createTask(toSend)
        this.snackbarText = 'Task created'
      }

      // تأكد من تحديث اللوحة
      await this.fetchTasks(this.projectId)

      // اغلق dialog
      this.dialog = false
    } catch (err) {
      // console.error('onDialogSave error', err)
      this.snackbarText = 'Save failed'
    } finally {
      this.snackbar = true
    }
  }
,
    // move via store action
    // async move(id, dir) {
    //   try {
    //     await this.moveTask({
    //       id,
    //       direction: dir === "right" ? "right" : "left",
    //       projectId: this.projectId,
    //     });
    //     this.snackbarText = "Task moved";
        
    //     this.snackbar = true;
    //   } catch (err) {
    //     // console.error('move error', err)
    //     this.snackbarText = "Move failed";
    //     this.snackbar = true;
    //   }
    // },
     async move(id, dir) {
    try {
      // dir should be 'right' or 'left'
      await this.moveTask({
        id,
        direction: dir === 'right' ? 'right' : 'left',
        projectId: this.projectId
      })
      this.snackbarText = 'Task moved'
      this.snackbar = true
      // fetchTasks usually called inside store after update; if not, uncomment:
      // await this.fetchTasks(this.projectId)
    } catch (err) {
      // console.error('move error', err)
      this.snackbarText = 'Move failed'
      this.snackbar = true
    }
  },

  // helper for disabling buttons (you already have them)
  isFirstCol(statusId) {
    return Number(statusId) <= 1
  },
  isLastCol(statusId) {
    return Number(statusId) >= 4
  }

    // delete via store action
    // async deleteTask(id) {
    //   if (!confirm('Are you sure you want to delete this task?')) return
    //   try {
    //     await this.deleteTaskAction(id, this.projectId)
    //     this.snackbarText = 'Task deleted'
    //     this.snackbar = true
    //   } catch (err) {
    //     console.error('deleteTask error', err)
    //     this.snackbarText = 'Delete failed'
    //     this.snackbar = true
    //   }
    // }
  },

  // fetch once on mount (no watchers)
  async mounted() {
    try {
      await this.fetchTasks(this.projectId);
    } catch (err) {
      // console.error('fetchTasks error', err)
      this.snackbarText = "Failed to load tasks";
      this.snackbar = true;
    }
  },
};
</script>

<style scoped>
.v-application {
  font-family: "Manrope", system-ui, -apple-system, "Segoe UI", Roboto,
    "Helvetica Neue", Arial;
}
.border-left-4 {
  border-left-width: 4px !important;
  border-left-color: #e53935 !important;
}
</style>
