<template>
  <v-dialog v-model="dialog" max-width="600px" persistent>
    <v-card>
      <!-- العنوان -->
      <v-card-title class="d-flex justify-space-between align-center">
        <span class="text-h6 font-weight-bold">Create New Project</span>
        <v-btn icon="mdi-close" variant="text" @click="closeDialog"></v-btn>
      </v-card-title>

      <v-divider></v-divider>

      <!-- النموذج -->
      <v-card-text>
        <v-form ref="form" v-model="valid" lazy-validation>
          <!-- اسم المشروع -->
          <v-text-field
            v-model="form.name"
            label="Project Name"
            :rules="[v => !!v || 'Project name is required']"
            required
            prepend-inner-icon="mdi-folder"
          ></v-text-field>

          <!-- الوصف -->
          <v-textarea
            v-model="form.description"
            label="Description"
            auto-grow
            rows="3"
            prepend-inner-icon="mdi-text-box-outline"
          ></v-textarea>

          <!-- الحالة -->
          <v-switch
            v-model="form.status"
            label="Active Status"
            color="success"
            inset
            true-value="Active"
            false-value="Inactive"
          ></v-switch>

          <!-- تاريخ التسليم -->
          <v-text-field
            v-model="form.dueDate"
            label="Due Date"
            type="date"
            :rules="[v => !!v || 'Due date is required']"
            prepend-inner-icon="mdi-calendar"
          ></v-text-field>

          <v-alert
            v-if="error"
            type="error"
            density="compact"
            class="mt-2"
          >
            {{ error }}
          </v-alert>
        </v-form>
      </v-card-text>

      <v-divider></v-divider>

      <!-- الأزرار -->
      <v-card-actions class="justify-end">
        <v-btn color="grey" variant="tonal" @click="closeDialog">Cancel</v-btn>
        <v-btn
          color="primary"
          variant="flat"
          :disabled="!valid"
          @click="saveProject"
        >
          Save Project
        </v-btn>
      </v-card-actions>
    </v-card>

    <!-- إشعار الحفظ -->
    <v-snackbar v-model="snackbar" color="success" timeout="2500">
      Project saved successfully!
      <template #actions>
        <v-btn color="white" variant="text" @click="snackbar = false">Close</v-btn>
      </template>
    </v-snackbar>
  </v-dialog>
</template>

<script>
import { useProjectStore } from '@/stores/ProjectStore'

export default {
  name: 'CreateProjectDialog',
  props: {
    modelValue: { type: Boolean, default: false },
  },
  data() {
    return {
      dialog: this.modelValue,
      valid: false,
      snackbar: false,
      error: null,
      form: {
        name: '',
        description: '',
        dueDate: '',
        status: 'Active',
        tasks: 0,
      },
    }
  },
  watch: {
    modelValue(val) {
      this.dialog = val
    },
    dialog(val) {
      this.$emit('update:modelValue', val)
    },
  },
  methods: {
    closeDialog() {
      this.dialog = false
    },
    async saveProject() {
      const form = this.$refs.form
      if (!form.validate()) return

      try {
        const store = useProjectStore()
        store.addProject({ ...this.form })
        this.snackbar = true
        this.$emit('saved', this.form)
        this.resetForm()
        this.dialog = false
      } catch (err) {
        this.error = err.message || 'Error saving project'
      }
    },
    resetForm() {
      this.form = {
        name: '',
        description: '',
        dueDate: '',
        status: 'Active',
        tasks: 0,
      }
      this.error = null
      this.valid = false
    },
  },
}
</script>

<style scoped>
.v-card-title {
  font-weight: 700;
}
</style>
