<template>
  <v-dialog v-model="show" max-width="560">
    <v-card>
      <v-card-title class="text-h6 font-weight-bold bg-primary text-white">
        {{ mode === 'create' ? 'إضافة مشروع' : 'تعديل مشروع' }}
      </v-card-title>

      <v-card-text>
        <v-form>
          <v-text-field
            v-model="form.name"
            label="اسم المشروع"
            required
          />
          <v-textarea
            v-model="form.description"
            label="الوصف"
          />
          <v-text-field
            v-model="form.dueDate"
            label="تاريخ الاستحقاق"
            type="date"
          />
        </v-form>

        <v-alert v-if="error" type="error" class="mt-2">{{ error }}</v-alert>
      </v-card-text>

      <v-card-actions>
        <v-spacer />
        <v-btn variant="text" @click="close">إلغاء</v-btn>
        <v-btn color="primary" @click="save" :loading="isLoading">
          حفظ
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
import { useProjectStore } from '@/stores/ProjectStore'
import { mapState, mapActions } from 'pinia'

export default {
  name: 'ProjectFormDialog',
  props: {
    modelValue: Boolean,
    mode: { type: String, default: 'create' },
    project: Object
  },
  emits: ['update:modelValue', 'saved'],
  data() {
    return {
      show: this.modelValue,
      form: { name: '', description: '', dueDate: '' }
    }
  },
  computed: {
    ...mapState(useProjectStore, ['isLoading', 'error'])
  },
  methods: {
    ...mapActions(useProjectStore, ['createProject', 'updateProject']),
    close() {
      this.show = false
      this.$emit('update:modelValue', false)
    },
    async save() {
      const payload = { ...this.form }

      if (this.mode === 'edit' && this.project?.id) {
        await this.updateProject(this.project.id, payload)
      } else {
        await this.createProject(payload)
      }

      this.$emit('saved')
      this.close()
    }
  }
}
</script>
