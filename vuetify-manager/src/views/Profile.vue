<!-- src/views/Profile.vue -->
<template>
  <v-app>
    <v-main>
      <v-container fluid class="py-6">
        <v-row justify="center">
          <v-col cols="12" md="8" lg="6">
            <v-card >
              <v-card-title class="d-flex">
                <span class="text-h6">Profile</span>
                <v-spacer />
                <v-btn text small color="red" @click="logout" v-if="user">
                  <v-icon left>mdi-logout</v-icon>
                  {{ $t ? $t('logout') : 'Logout' }}
                </v-btn>
              </v-card-title>

              <v-divider />

              <v-card-text>
                <v-skeleton-loader v-if="isLoading" type="card" />
                <div v-else>
                  <v-row>
                    <v-col cols="12" class="mb-4 text-center">
                      <v-avatar size="96" class="mb-2">
                        <v-icon size="96">mdi-account-circle</v-icon>
                      </v-avatar>
                      <div class="text-subtitle-1">{{ user?.name || '-' }}</div>
                      <div class="caption grey--text">{{ user?.email || '-' }}</div>
                    </v-col>

                    <v-col cols="12" sm="6">
                      <v-list dense>
                        <v-list-item>
                          <v-list-item-content>
                            <v-list-item-title class="subtitle-2">User ID</v-list-item-title>
                            <v-list-item-subtitle>{{ user?.userId ?? '-' }}</v-list-item-subtitle>
                          </v-list-item-content>
                        </v-list-item>

                        <v-list-item>
                          <v-list-item-content>
                            <v-list-item-title class="subtitle-2">Role</v-list-item-title>
                            <v-list-item-subtitle>{{ user?.role || '-' }}</v-list-item-subtitle>
                          </v-list-item-content>
                        </v-list-item>
                      </v-list>
                    </v-col>

               
                  </v-row>

                  <v-alert v-if="error" type="error" dense class="mt-4">
                    {{ error }}
                  </v-alert>
                </div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import api from '@/plugins/axios'
import { mapState, mapActions } from 'pinia'
import { useAuthStore } from '@/stores/authStore' 

export default {
  name: 'ProfileView',
  data() {
    return {
      isLoading: false,
      error: null
    }
  },

  computed: {
    ...mapState(useAuthStore, ['user', 'token'])
  },

  methods: {
    ...mapActions(useAuthStore, ['setUser', 'clearToken']),

    async fetchUserFromApi() {
      this.isLoading = true
      this.error = null
      try {
        const res = await api.get('https://project-management-barakah.vercel.app/auth/profile')
        const u = res?.data || null
        if (u) {
          this.setUser(u)
        } else {
          this.error = 'No user data returned from server'
        }
      } catch (err) {
        const status = err?.response?.status
        if (status === 401) {
          this.clearToken()
          this.$router.push('/login').catch(()=>{})
          return
        }
        this.error = err?.response?.data?.message || 'Failed to load profile'
        console.error('GET /me error:', err)
      } finally {
        this.isLoading = false
      }
    },

    refresh() {
      this.fetchUserFromApi().catch(()=>{})
    },

    logout() {
      this.clearToken()
      localStorage.removeItem('access_token')
      this.$router.push('/login').catch(()=>{})
    },

    goToEdit() {
      // مسار وهمي للتحرير؛ غيره إذا عندك صفحة تحرير
      this.$router.push('/profile/edit').catch(()=>{})
    }
  },

  created() {
    // إذا عندنا بيانات مسبقًا في الستور، نظهرها وإلا نطلبها من API
    if (!this.user) {
      this.fetchUserFromApi().catch(()=>{})
    }
  }
}
</script>

<style scoped>
.v-application { font-family: 'Manrope', system-ui, -apple-system, 'Segoe UI', Roboto; }
</style>
