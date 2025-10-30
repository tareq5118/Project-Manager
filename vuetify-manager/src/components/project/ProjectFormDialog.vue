<template>
  <v-dialog v-model="show" max-width="560">
    <v-card>
      <v-card-title class="text-h6 font-weight-bold bg-primary text-white">
        {{ mode === 'create' ? 'إضافة مشروع' : 'تعديل مشروع' }}
      </v-card-title>

      <v-card-text>
        <v-form ref="formRef">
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
            required
          />
        </v-form>

        <!-- عرض الأخطاء -->
        <v-alert v-if="localError" type="error" class="mt-2">
          {{ localError }}
        </v-alert>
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
      form: { name: '', description: '', dueDate: '' },
      localError: null
    }
  },
  computed: {
    ...mapState(useProjectStore, ['isLoading'])
  },
  watch: {
    modelValue(val) {
      this.show = val
      if (val && this.project) {
        this.form = { 
          name: this.project.name || '', 
          description: this.project.description || '', 
          dueDate: this.project.dueDate || '' 
        }
      } else if (val && this.mode === 'create') {
        this.form = { name: '', description: '', dueDate: '' }
      }
      this.localError = null
    }
  },
  methods: {
    ...mapActions(useProjectStore, ['createProject', 'updateProject']),
    close() {
      this.show = false
      this.$emit('update:modelValue', false)
      this.localError = null
    },
    async save() {
      this.localError = null

      // التحقق من الحقول المطلوبة
      if (!this.form.name || !this.form.dueDate) {
        this.localError = 'الرجاء ملء جميع الحقول المطلوبة'
        return
      }

      const payload = { ...this.form }

      try {
        if (this.mode === 'edit' && this.project?.id) {
          await this.updateProject(this.project.id, payload)
        } else {
          await this.createProject(payload)
        }
        this.$emit('saved') // إعلام الأب بالنجاح
        this.close()
      } catch (err) {
        // عرض الخطأ من API
        this.localError = err.response?.data?.message || 'حدث خطأ أثناء الحفظ'
        console.error('Project save error:', err)
      }
    }
  }
}
</script>
