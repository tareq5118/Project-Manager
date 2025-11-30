<template>
  <v-app>
    <v-main>
      <v-container fluid class="py-6">
        <v-row align="center" class="mb-4">
          <v-col cols="12" md="6">
            <h2 class="text-h5">Invitations</h2>
            <div class="text-subtitle-2 grey--text">Manage project invitations</div>
          </v-col>

          <!-- <v-col cols="12" md="6" class="d-flex justify-end ">
            <v-btn class="mx-4" color="primary" @click="openCreateDialog"><v-icon left>mdi-plus</v-icon>New Invitation</v-btn>
            <v-btn text @click="resetDemo">Reset Demo</v-btn>
          </v-col> -->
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
              <!-- <v-btn small color="red" @click="remove(item)"><v-icon>mdi-delete</v-icon></v-btn> -->
            </template>
          </v-data-table>
        </v-card>

        <!-- <v-dialog v-model="dialog" max-width="560px">
          <v-card>
            <v-card-title>
              <span class="text-h6">Create Invitation</span>
              <v-spacer />
              <v-btn icon @click="dialog = false"><v-icon>mdi-close</v-icon></v-btn>
            </v-card-title>

            <v-card-text>
              <v-form v-model="valid" lazy-validation>
                <v-select v-model="form.senderId" :items="users" item-title="name" item-value="id" label="Sender" required />
                <v-select v-model="form.receiverId" :items="users" item-title="name" item-value="id" label="Receiver" required />
                <v-select v-model="form.projectId" :items="projects" item-title="name" item-value="id" label="Project" required />
              </v-form>
              <v-alert v-if="storeError" type="error" dense class="mt-4">{{ storeError }}</v-alert>
            </v-card-text>

            <v-card-actions class="justify-end">
              <v-btn text @click="dialog = false">Cancel</v-btn>
              <v-btn color="primary" :disabled="!valid || isLoading" @click="create">Create</v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog> -->

      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import { mapState, mapActions } from 'pinia'
import { useInvitationStore } from '@/stores/invitationStore'

export default {
  name: 'InvitationsPage',
  data() {
    return {
      // demo users & projects (replace with real data if available)
      users: [
        { id: 1, name: 'John Doe' },
        { id: 2, name: 'Jane Smith' },
        { id: 3, name: 'Ali Ahmad' }
      ],
      projects: [
        { id: 1, name: 'Website Redesign' },
        { id: 2, name: 'Mobile App Launch' }
      ],

      dialog: false,
      valid: false,
      form: { senderId: null, receiverId: null, projectId: null },

      search: '',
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
  },

  computed: {
    // pinia state mapping
    ...mapState(useInvitationStore, ['invitations', 'isLoading', 'error']),

    // local computed view
    filteredInvitations() {
      const q = (this.search || '').trim().toLowerCase()
      if (!q) return this.invitations || []
      return (this.invitations || []).filter(i => {
        const sender = this.users.find(u => u.id === i.senderId)?.name || ''
        const receiver = this.users.find(u => u.id === i.receiverId)?.name || ''
        const project = this.projects.find(p => p.id === i.projectId)?.name || ''
        return `${sender} ${receiver} ${project}`.toLowerCase().includes(q)
      })
    },

    storeError() {
      return this.error
    }
  },

  methods: {
    // pinia actions mapping
    ...mapActions(useInvitationStore, [
      'fetchInvitations',
      'sendInvitation',
      'approveInvitation',
      'rejectInvitation',
      'removeInvitation'
    ]),

    displayUser(id) {
      return this.users.find(u => u.id === id)?.name || `User ${id}`
    },

    displayProject(id) {
      return this.projects.find(p => p.id === id)?.name || `Project ${id}`
    },

    statusColor(status) {
      if (status === 'PENDING') return 'grey darken-1'
      if (status === 'ACCEPTED') return 'green'
      if (status === 'REJECTED') return 'red'
      return 'grey'
    },

    openCreateDialog() {
      this.form = { senderId: null, receiverId: null, projectId: null }
      this.dialog = true
    },

    async create() {
      if (!this.form.receiverId || !this.form.projectId) return
      try {
        await this.sendInvitation({ senderId: this.form.senderId, receiverId: this.form.receiverId, projectId: this.form.projectId })
        this.dialog = false
      } catch (err) {
        // error message handled in store (this.error)
      }
    },

    async accept(item) {
      try {
        await this.approveInvitation(item.id)
      } catch (err) {}
    },

    async reject(item) {
      try {
        await this.rejectInvitation(item.id)
      } catch (err) {}
    },

    async remove(item) {
      if (!confirm(`Delete invitation #${item.id}?`)) return
      try {
        await this.removeInvitation(item.id)
      } catch (err) {}
    },

    resetDemo() {
      this.$nextTick(() => {
        this.fetchInvitations().catch(()=>{})
      })
    }
  },

  created() {
    // fetch initial data
    this.fetchInvitations().catch(()=>{})
  }
}
</script>

<style scoped>
.v-application { font-family: 'Manrope', system-ui, -apple-system, 'Segoe UI', Roboto; }
</style>
