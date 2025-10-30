<template>
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="6" lg="4">
        <v-card elevation="8" class="pa-8 rounded-lg">
          <div class="text-center mb-6">
            <v-icon size="56" color="primary">mdi-shield-lock</v-icon>
            <h2 class="mt-3 mb-1 font-weight-bold">Admin Portal</h2>
            <p class="text-medium-emphasis">Please sign in to your account</p>
          </div>

          <v-form @submit.prevent="onSubmit">
            <!-- Email -->
            <v-text-field
              v-model="email"
              label="Email"
              outlined
              class="mb-4"
              :disabled="isLoading"
            />

            <!-- Password -->
            <v-text-field
              v-model="password"
              label="Password"
              type="password"
              outlined
              class="mb-4"
              :disabled="isLoading"
            />

            <!-- API / Generic Error -->
            <v-alert v-if="error" type="error" dense class="mb-4">
              {{ error }}
            </v-alert>

            <!-- Forgot Password -->
            <div class="text-right mb-6">
              <a href="#" class="text-primary text-sm" @click.prevent="gotoForgot">Forgot your password?</a>
            </div>

            <!-- Buttons -->
            <v-row>
              <v-col cols="12" class="d-flex gap-4">
                <v-btn color="primary" class="flex-grow-1" type="submit" :loading="isLoading">
                  Log In
                </v-btn>
                <v-btn variant="outlined" class="flex-grow-1" @click="clear" :disabled="isLoading">
                  Clear
                </v-btn>
              </v-col>
            </v-row>
          </v-form>

          <div class="text-center mt-8 text-caption text-medium-emphasis">
            © 2023 ProjectManagement Inc. All rights reserved.
          </div>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import api from '@/plugins/axios'
import { useAuthStore } from '@/stores/authStore'
import { mapActions, mapState } from 'pinia'

export default {
  name: 'LoginView',
  data() {
    return {
      email: '',
      password: '',
      remember: false,
      isLoading: false,
      error: null
    }
  },
  computed: {
    // نستخدم mapState لقراءة التوكن إن أردت (مثال)
    ...mapState(useAuthStore, ['token'])
  },
  methods: {
    // خريطة الدوال من authStore: setToken, setUser, clearToken متوفرة في الـstore
    ...mapActions(useAuthStore, ['setToken', 'setUser', 'clearToken']),

    validateInputs() {
      if (!this.email) {
        this.error = 'Email is required'
        return false
      }
      // email basic check
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailPattern.test(this.email)) {
        this.error = 'Invalid email'
        return false
      }
      if (!this.password) {
        this.error = 'Password is required'
        return false
      }
      if (this.password.length < 6) {
        this.error = 'Password must be at least 6 characters'
        return false
      }
      this.error = null
      return true
    },

    gotoForgot() {
      if (this.$router) {
        this.$router.push({ name: 'ForgotPassword' }).catch(() => {})
      }
    },

    clear() {
      this.email = ''
      this.password = ''
      this.error = null
    },

    async onSubmit() {
      if (!this.validateInputs()) return

      this.isLoading = true
      this.error = null

      try {
        // استدعاء API: POST /auth/login
        const res = await api.post('https://project-management-barakah.vercel.app/auth/login', {
          email: this.email,
          password: this.password
        })

        const token = res?.data?.access_token
        const user = res?.data?.user || null

        if (!token) {
          this.error = 'No access token returned from server'
          return
        }

        // استخدم دوال الـstore المربوطة عبر mapActions
        this.setToken(token)
        if (user) this.setUser(user)

        // حفظ في localStorage من جهة authStore (يفعل ذلك عادة) - لكن للتأكيد:
        try { localStorage.setItem('access_token', token) } catch (_) {}

        // إعادة التوجيه لصفحة المشاريع (تأكّد اسم المسار في router)
        if (this.$router) {
          // نتحقق إن كان المسار موجود قبل push لتجنّب "No match" errors
          const router = this.$router
          if (router.hasRoute && router.hasRoute('Projects')) {
            router.push({ name: 'Projects' }).catch(() => {})
          } else {
            router.push('/').catch(() => {})
          }
        }
      } catch (err) {
        // طباعة تفصيلية لمساعدة التشخيص إن أردت
        console.error('Login API error (full):', err)
        const resp = err?.response
        if (resp) {
          this.error = resp?.data?.message || `Login failed (status ${resp.status})`
        } else {
          this.error = 'Network or server error'
        }
      } finally {
        this.isLoading = false
      }
    }
  }
}
</script>

<style scoped>
.text-medium-emphasis {
  color: rgba(0, 0, 0, 0.6);
}
</style>
