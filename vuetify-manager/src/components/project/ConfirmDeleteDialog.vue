<template>
  <v-dialog v-model="show" max-width="400">
    <v-card>
      <v-card-title class="text-h6 text-error">
        تأكيد الحذف
      </v-card-title>

      <v-card-text>
        هل أنت متأكد من حذف المشروع <b>{{ item?.name }}</b>؟
        <v-alert v-if="error" type="error" class="mt-3">
          {{ error }}
        </v-alert>
      </v-card-text>

      <v-card-actions>
        <v-spacer />
        <v-btn variant="text" @click="cancel">إلغاء</v-btn>
        <v-btn color="error" @click="confirm" :loading="isLoading">
          حذف
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
import { useProjectStore } from '@/stores/ProjectStore'
import { mapState, mapActions } from 'pinia'

export default {
  name: 'ConfirmDeleteDialog',
  props: { modelValue: Boolean, item: Object },
  emits: ['update:modelValue', 'deleted'],
  data() {
    return { show: this.modelValue }
  },
  computed: {
    ...mapState(useProjectStore, ['isLoading', 'error'])
  },
  methods: {
    ...mapActions(useProjectStore, ['deleteProject']),
    cancel() {
      this.show = false
      this.$emit('update:modelValue', false)
    },
    async confirm() {
      await this.deleteProject(this.item.id)
      this.$emit('deleted', this.item)
      this.cancel()
    }
  }
}
</script>
