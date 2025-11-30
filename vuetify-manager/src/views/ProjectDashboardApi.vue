<!-- src/views/ProjectsPage.vue -->
<template>
  <v-app>
    <!-- <v-navigation-drawer permanent color="white" theme="light">
      <v-list-item
        class="py-4"
        title="ProjectFlow"
        subtitle="نظام إدارة المهام"
        prepend-icon="mdi-format-list-checks"
        style="color: #1976D2;"
      ></v-list-item>
      <v-divider />
      <v-list density="compact" nav>
        <v-list-item prepend-icon="mdi-folder-open" title="المشاريع" value="projects" active color="primary" />
        <v-list-item prepend-icon="mdi-check-all" title="المهام" value="tasks" />
        <v-list-item prepend-icon="mdi-chart-bar" title="التحليلات" value="analytics" />
        <v-list-item prepend-icon="mdi-account-group" title="إدارة المستخدمين" value="users" />
        <v-list-item prepend-icon="mdi-cog" title="الإعدادات" value="settings" />
      </v-list>
    </v-navigation-drawer> -->
    <v-main>


      <!-- <v-toolbar color="white" flat class="border-b shadow-sm">
        <v-toolbar-title class="font-weight-bold">لوحة المشاريع</v-toolbar-title>
        <v-spacer />
      
      </v-toolbar> -->

      <v-container fluid class="pa-6">
        <!-- Filters -->
        <v-row dense class="mb-4">
          <v-col cols="12" sm="6" lg="3">
            <!-- <v-text-field

              v-model="filters.query"
              label="البحث بالاسم أو الوصف"
              prepend-inner-icon="mdi-magnify"
              variant="outlined"
              density="compact"
              clearable
              hide-details
              class="bg-white rounded-lg"
            /> -->
              <v-btn color="primary" class="font-weight-bold" @click="openCreateModal">
          <v-icon start>mdi-plus-circle</v-icon>
          إنشاء مشروع جديد
        </v-btn>
          </v-col>
<!-- 
          <v-col cols="12" sm="6" lg="3">
            <v-select
              v-model="filters.status"
              :items="['All','Active','Inactive','Overdue']"
              label="تصفية حسب الحالة"
              variant="outlined"
              density="compact"
              hide-details
              class="bg-white rounded-lg"
            />
          </v-col>

          <v-col cols="12" sm="6" lg="3">
            <v-text-field
              v-model="filters.startDate"
              type="date"
              label="تاريخ البداية"
              variant="outlined"
              density="compact"
              hide-details
              class="bg-white rounded-lg"
            />
          </v-col>

          <v-col cols="12" sm="6" lg="3">
            <v-text-field
              v-model="filters.endDate"
              type="date"
              label="تاريخ النهاية"
              variant="outlined"
              density="compact"
              hide-details
              class="bg-white rounded-lg"
            />
          </v-col> -->
        </v-row>

        <!-- Loading -->
        <v-row v-if="isLoading" justify="center" class="my-8">
          <v-col cols="12" class="text-center">
            <v-progress-circular indeterminate color="primary" size="64" />
            <div class="mt-4 text-h6 text-primary">جارٍ تحميل المشاريع...</div>
          </v-col>
        </v-row>

        <!-- Error -->
        <v-alert v-if="error" type="error" icon="mdi-alert-circle" variant="tonal" class="mb-4">
          فشل في جلب المشاريع: {{ error }}
        </v-alert>

        <!-- Projects Grid -->
        <ProjectsGrid
          :projects="filteredProjects"
          :isLoading="isLoading"
          @edit="openEditModal"
        />
      </v-container>

      <!-- Snackbar -->
      <AppSnackbar :model="snackbar" />

      <!-- Project Form Dialog -->
      <ProjectFormDialog
        :model-value="modal.show"
        :mode="modal.mode"
        :project="editingProject"
        @update:modelValue="modal.show = $event"
        @saved="onSaved"
      />

      <!-- Confirm Delete Dialog -->
      <ConfirmDeleteDialog
        :model-value="deleteModal.show"
        :item="deleteModal.project"
        @update:modelValue="deleteModal.show = $event"
        @deleted="onDeleted"
      />
    </v-main>
  </v-app>
</template>

<script>
import ProjectsGrid from '@/components/project/ProjectsGrid.vue'
import ProjectFormDialog from '@/components/project/ProjectFormDialog.vue'
import ConfirmDeleteDialog from '@/components/project/ConfirmDeleteDialog.vue'
import mainLayout from '@/Layout/mainLayout.vue'
import AppSnackbar from '@/components/project/AppSnackbar.vue'
import { useProjectStore } from '@/stores/ProjectStore'
import { mapState, mapActions } from 'pinia'

export default {
  name: 'ProjectsPage',
  components: { mainLayout,ProjectsGrid, ProjectFormDialog, ConfirmDeleteDialog, AppSnackbar, },

  data() {
    return {
      filters: { query: '', status: 'All', startDate: null, endDate: null },
      modal: { show: false, mode: 'create', editingId: null },
      deleteModal: { show: false, project: null },
      editingProject: null,
      snackbar: { show: false, text: '', color: 'success' }
    }
  },

  computed: {
    ...mapState(useProjectStore, ['projects', 'isLoading', 'error']),

    filteredProjects() {
      const q = (this.filters.query || '').toLowerCase().trim()
      const s = this.filters.startDate ? new Date(this.filters.startDate) : null
      const e = this.filters.endDate ? new Date(this.filters.endDate) : null

      return (this.projects || [])
        .filter(p => {
          if (this.filters.status !== 'All' && p.status !== this.filters.status) return false
          if (q && !(`${p.name} ${p.description}`.toLowerCase().includes(q))) return false

          const due = new Date(p.dueDate)
          if (isNaN(due.getTime())) return true

          if (s && due < s) return false
          if (e) {
            const endExclusive = new Date(e)
            endExclusive.setDate(e.getDate() + 1)
            if (due >= endExclusive) return false
          }
          return true
        })
        .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    }
  },

  methods: {
    ...mapActions(useProjectStore, ['fetchProjects', 'createProject', 'updateProject', 'deleteProject']),

    openCreateModal() {
      this.modal.mode = 'create'
      this.modal.editingId = null
      this.editingProject = null
      this.modal.show = true
    },

    openEditModal(project) {
      this.modal.mode = 'edit'
      this.modal.editingId = project.id
      this.editingProject = JSON.parse(JSON.stringify(project))
      this.modal.show = true
    },

    // async onSaved(projectData) {
    //   try {
    //     if (this.modal.mode === 'create') {
    //       await this.createProject(projectData)
    //     } else if (this.modal.mode === 'edit') {
    //       await this.updateProject(this.modal.editingId)
    //     }
    //     this.showSnackbar('تم حفظ المشروع بنجاح.', 'success')
    //     await this.fetchPojects()
    //   } catch (err) {
    //     this.showSnackbar('فشل في حفظ المشروع.', 'error')
    //     console.error(err)
    //   }
    // },
    async onSaved(projectData) {
  try {
    if (this.modal.mode === 'create') {
      await this.createProject(projectData)
    } else if (this.modal.mode === 'edit') {
      await this.updateProject(this.modal.editingId, projectData) // أرسل بيانات التحديث
    }

    await this.fetchProjects() 
    this.showSnackbar('تم حفظ المشروع بنجاح.', 'success')

  } catch (err) {
    this.showSnackbar('فشل في حفظ المشروع.', 'error')
    console.error(err)
  }
},


    async onDeleted(item) {
      try {
        await this.deleteProject(item.id)
        this.showSnackbar(`تم حذف المشروع "${item.name}".`, 'success')
        await this.fetchPojects()
      } catch (err) {
        this.showSnackbar('فشل في حذف المشروع.', 'error')
        console.error(err)
      }
    },

    showSnackbar(text, type = 'success') {
      this.snackbar.text = text
      this.snackbar.color = type === 'success' ? 'success' : 'error'
      this.snackbar.show = true
    }
  },

  created() {
    this.fetchProjects().catch(err => {
      console.error('fetchProjects error:', err)
    })
  }
}
</script>

<style scoped>
.v-application { font-family: 'Manrope', system-ui, -apple-system, 'Segoe UI', Roboto; }
</style>
