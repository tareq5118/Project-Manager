<template>
  <v-app>
    <v-main>
      <v-container fluid class="py-6">
        <v-row align="center" class="mb-4">
          <v-col cols="12" md="6">
            <h2 class="text-h5">Invitations</h2>
            <div class="text-subtitle-2 grey--text">Manage project invitations</div>
          </v-col>

          <v-col cols="12" md="6" class="d-flex justify-end gap-2">
            <v-btn color="primary" @click="openCreateDialog"><v-icon left>mdi-plus</v-icon>New Invitation</v-btn>
            <v-btn text @click="resetDemo">Reset Demo</v-btn>
          </v-col>
        </v-row>

        <v-card>
          <v-card-title>
            Invitations list
            <v-spacer />
            <v-text-field v-model="search" append-icon="mdi-magnify" dense hide-details placeholder="Search by name/project" />
          </v-card-title>

          <v-data-table
            :items="filteredInvitations"
            :headers="headers"
            item-key="id"
            class="elevation-0"
            dense
          >
            <template #item.senderId="{ item }">
              {{ displayUser(item.senderId) }}
            </template>

            <template #item.receiverId="{ item }">
              {{ displayUser(item.receiverId) }}
            </template>

            <template #item.projectId="{ item }">
              {{ displayProject(item.projectId) }}
            </template>

            <template #item.status="{ item }">
              <v-chip :color="statusColor(item.status)" small dark>{{ item.status }}</v-chip>
            </template>

            <template #item.actions="{ item }">
              <v-btn small color="green" v-if="item.status === 'PENDING'" @click="accept(item)"><v-icon>mdi-check</v-icon></v-btn>
              <v-btn small color="orange" v-if="item.status === 'PENDING'" @click="reject(item)"><v-icon>mdi-close</v-icon></v-btn>
              <v-btn small color="red" @click="remove(item)"><v-icon>mdi-delete</v-icon></v-btn>
            </template>
          </v-data-table>
        </v-card>

        <!-- Create dialog -->
        <v-dialog v-model="dialog" max-width="560px">
          <v-card>
            <v-card-title>
              <span class="text-h6">Create Invitation</span>
              <v-spacer />
              <v-btn icon @click="dialog = false"><v-icon>mdi-close</v-icon></v-btn>
            </v-card-title>

            <v-card-text>
              <v-form ref="form" v-model="valid" lazy-validation>
                <v-select v-model="form.senderId" :items="users" item-title="name" item-value="id" label="Sender" required />
                <v-select v-model="form.receiverId" :items="users" item-title="name" item-value="id" label="Receiver" required />
                <v-select v-model="form.projectId" :items="projects" item-title="name" item-value="id" label="Project" required />
              </v-form>
            </v-card-text>

            <v-card-actions class="justify-end">
              <v-btn text @click="dialog = false">Cancel</v-btn>
              <v-btn color="primary" :disabled="!valid" @click="create">Create</v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>

      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import { useInvitationStore } from '@/stores/invitationStore'
import { ref, computed } from 'vue'

export default {
  name: 'InvitationsPage',
  setup() {
    const invitationStore = useInvitationStore()

    // محاكاة بيانات المستخدمين والمشاريع (يمكنك ربطها لاحقًا)
    const users = ref([
      { id: 1, name: 'John Doe' },
      { id: 2, name: 'Jane Smith' },
      { id: 3, name: 'Ali Ahmad' }
    ])
    const projects = ref([
      { id: 1, name: 'Website Redesign' },
      { id: 2, name: 'Mobile App Launch' }
    ])

    // local UI state
    const dialog = ref(false)
    const valid = ref(false)
    const form = ref({ senderId: null, receiverId: null, projectId: null })

    const search = ref('')

    // computed lists from store
    const invitations = computed(() => invitationStore.all)

    const filteredInvitations = computed(() => {
      const q = search.value.trim().toLowerCase()
      if (!q) return invitations.value
      return invitations.value.filter(i => {
        const sender = users.value.find(u => u.id === i.senderId)?.name || ''
        const receiver = users.value.find(u => u.id === i.receiverId)?.name || ''
        const project = projects.value.find(p => p.id === i.projectId)?.name || ''
        return `${sender} ${receiver} ${project}`.toLowerCase().includes(q)
      })
    })

    function displayUser(id) {
      return users.value.find(u => u.id === id)?.name || `User ${id}`
    }
    function displayProject(id) {
      return projects.value.find(p => p.id === id)?.name || `Project ${id}`
    }

    function statusColor(status) {
      if (status === 'PENDING') return 'grey darken-1'
      if (status === 'ACCEPTED') return 'green'
      if (status === 'REJECTED') return 'red'
      return 'grey'
    }

    function openCreateDialog() {
      form.value = { senderId: null, receiverId: null, projectId: null }
      dialog.value = true
    }

    function create() {
      if (!form.value.senderId || !form.value.receiverId || !form.value.projectId) return
      invitationStore.addInvitation({ ...form.value, status: 'PENDING' })
      dialog.value = false
    }

    function accept(item) {
      invitationStore.acceptInvitation(item.id)
    }

    function reject(item) {
      invitationStore.rejectInvitation(item.id)
    }

    function remove(item) {
      if (!confirm(`Delete invitation #${item.id}?`)) return
      invitationStore.removeInvitation(item.id)
    }

    function resetDemo() {
      invitationStore.reset([
        {
          id: 1, senderId: 1, receiverId: 2, projectId: 1,
          status: 'PENDING', createdAt: '2025-01-15T10:00:00Z', updatedAt: '2025-01-15T10:00:00Z'
        }
      ])
    }

    return {
      // state
      users, projects, dialog, form, valid, search,
      // computed
      invitations, filteredInvitations,
      // helpers
      displayUser, displayProject, statusColor,
      // actions
      openCreateDialog, create, accept, reject, remove, resetDemo
    }
  },
  data() {
    return {
      headers: [
        { title: 'ID', value: 'id' },
        { title: 'Sender', value: 'senderId' },
        { title: 'Receiver', value: 'receiverId' },
        { title: 'Project', value: 'projectId' },
        { title: 'Status', value: 'status' },
        { title: 'Created', value: 'createdAt' },
        { title: 'Actions', value: 'actions', sortable: false }
      ]
    }
  }
}
</script>

<style scoped>
.v-application { font-family: 'Manrope', system-ui, -apple-system, 'Segoe UI', Roboto; }
</style>
