<!-- <template>
  <v-dialog
    v-model="internalShow"
    max-width="640px"
  >
    <v-card>
      <v-card-title>
        <span class="text-h6">{{ localTask.id ? 'Edit Task' : 'New Task' }}</span>
        <v-spacer />
        <v-btn icon @click="closeDialog">
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </v-card-title>

      <v-card-text>
        <v-form v-model="valid" lazy-validation>
          <v-text-field
            v-model="localTask.name"
            :rules="[requiredRule]"
            label="Name"
            required
          />

          <v-textarea
            v-model="localTask.description"
            label="Description"
            rows="3"
          />

          <v-row>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="localTask.startDate"
                label="Start Date"
                type="date"
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="localTask.endDate"
                label="End Date"
                type="date"
                :rules="[() => dateOrderRule(localTask.startDate, localTask.endDate)]"
              />
            </v-col>
          </v-row>

          <v-select
            v-model="localTask.statusKey"
            :items="statusOptions"
            item-title="text"
            item-value="value"
            label="Status"
          />
        </v-form>
      </v-card-text>

      <v-card-actions class="justify-end">
        <v-btn text @click="closeDialog">Cancel</v-btn>
        <v-btn color="primary" :disabled="!valid" @click="saveTask">
          {{ localTask.id ? 'Save' : 'Create' }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: 'TaskDialog',
  props: {
    show: { type: Boolean, default: false },
    task: { type: Object, required: true },
    statusOptions: {
      type: Array,
      default: () => [
        { text: 'To Do', value: 'todo' },
        { text: 'In Progress', value: 'inprogress' },
        { text: 'In Review', value: 'inreview' },
        { text: 'Done', value: 'done' }
      ]
    }
  },
  data() {
    return {
      internalShow: this.show,
      valid: false,
      localTask: {
        id: this.task?.id || null,
        name: this.task?.name || '',
        description: this.task?.description || '',
        startDate: this.task?.startDate || '',
        endDate: this.task?.endDate || '',
        statusKey: this.task?.statusKey || 'todo'
      }
    }
  },
  watch: {
    show(newVal) {
      this.internalShow = newVal
      if (newVal) this.initLocalTask()
    },
    task: {
      handler() {
        this.initLocalTask()
      },
      deep: true
    }
  },
  methods: {
    initLocalTask() {
      this.localTask = {
        id: this.task?.id || null,
        name: this.task?.name || '',
        description: this.task?.description || '',
        startDate: this.task?.startDate || '',
        endDate: this.task?.endDate || '',
        statusKey: this.task?.statusKey || 'todo'
      }
      this.valid = false
    },
    closeDialog() {
      this.internalShow = false
      this.$emit('close')
    },
    requiredRule(value) {
      return !!value || 'This field is required'
    },
    dateOrderRule(start, end) {
      if (!start || !end) return true
      return new Date(start) <= new Date(end) || 'Start date must be before end date'
    },
    saveTask() {
      if (!this.valid) return
      const payload = {
        id: this.localTask.id,
        name: this.localTask.name,
        description: this.localTask.description,
        startDate: this.localTask.startDate || null,
        endDate: this.localTask.endDate || null,
        statusKey: this.localTask.statusKey
      }
      this.$emit('save', payload)
      this.closeDialog()
    }
  }
}
</script> -->
<template>
  <v-dialog v-model="model" max-width="640px">
    <v-card>
      <v-card-title>
        <span class="text-h6">
          {{ localTask.id ? "Edit Task" : "New Task" }}
        </span>
        <v-spacer />
        <v-btn icon @click="closeDialog">
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </v-card-title>

      <v-card-text>
        <v-form v-model="valid" lazy-validation>
          <v-text-field
            v-model="localTask.name"
            :rules="[requiredRule]"
            label="Name"
            required
          />

          <v-textarea
            v-model="localTask.description"
            label="Description"
            rows="3"
          />

          <v-row>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="localTask.startDate"
                label="Start Date"
                type="date"
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="localTask.endDate"
                label="End Date"
                type="date"
                :rules="[() => dateOrderRule(localTask.startDate, localTask.endDate)]"
              />
            </v-col>
          </v-row>

          <v-select
            v-model="localTask.statusKey"
            :items="statusOptions"
            item-title="text"
            item-value="value"
            label="Status"
          />
        </v-form>
      </v-card-text>

      <v-card-actions class="justify-end">
        <v-btn text @click="closeDialog">Cancel</v-btn>
        <v-btn color="primary" :disabled="!valid" @click="saveTask">
          {{ localTask.id ? "Save" : "Create" }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: "TaskDialog",
  props: {
    modelValue: { type: Boolean, required: true },
    modelTask: {
      type: Object,
      default: () => ({
        id: null,
        name: "",
        description: "",
        startDate: "",
        endDate: "",
        statusKey: "todo",
      }),
    },
    statusOptions: {
      type: Array,
      default: () => [
        { text: "To Do", value: "todo" },
        { text: "In Progress", value: "inprogress" },
        { text: "In Review", value: "inreview" },
        { text: "Done", value: "done" },
      ],
    },
  },
  emits: ["update:modelValue", "save"],
  data() {
    return {
      model: this.modelValue,
      valid: false,
      localTask: { ...this.modelTask },
    };
  },
  methods: {
    requiredRule(value) {
      return !!value || "This field is required";
    },
    dateOrderRule(start, end) {
      if (!start || !end) return true;
      return new Date(start) <= new Date(end) || "Start date must be before end date";
    },
    closeDialog() {
      this.model = false;
      this.$emit("update:modelValue", false);
    },
    saveTask() {
      if (!this.valid) return;
      this.$emit("save", { ...this.localTask });
      this.closeDialog();
    },
  },
  updated() {
    // ملاحظة: نحدّث البيانات هنا بدل watch
    if (this.model && this.localTask.id !== this.modelTask.id) {
      this.localTask = { ...this.modelTask };
    }
  },
};
</script>
