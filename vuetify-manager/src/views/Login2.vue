<!-- src/views/Login.vue
<template>
  <v-app>
    <v-main class="d-flex align-center justify-center" style="min-height:100vh; background:#f5f7f8;">
      <v-card width="420" class="pa-6 elevation-6">
        <v-card-title class="text-h6">تسجيل الدخول</v-card-title>

        <v-card-text>
          <v-form @submit.prevent="submit">
            <v-text-field
              v-model="email"
              label="البريد الإلكتروني"
              type="email"
              required
              :disabled="isLoading"
              prepend-inner-icon="mdi-email"
            />
            <v-text-field
              v-model="password"
              label="كلمة المرور"
              type="password"
              required
              :disabled="isLoading"
              prepend-inner-icon="mdi-lock"
            />

            <v-alert v-if="error" type="error" dense class="mt-3">
              {{ error }}
            </v-alert>

            <div class="d-flex justify-space-between align-center mt-4">
              <v-checkbox v-model="remember" label="تذكرني" :disabled="isLoading" density="compact" />
              <v-btn text small @click="gotoForgot" :disabled="isLoading">نسيت كلمة المرور؟</v-btn>
            </div>

            <v-card-actions class="mt-4 pa-0">
              <v-spacer />
              <v-btn color="primary" type="submit" :loading="isLoading">
                تسجيل الدخول
              </v-btn>
            </v-card-actions>
          </v-form>
        </v-card-text>

        <v-card-subtitle class="text-center mt-4">
          <small class="text-muted">أو سجّل دخولك باستخدام حساب تجريبي للاختبار</small>
          <div class="mt-2">
            <v-btn text small @click="fillDemo" :disabled="isLoading">ملء بيانات تجريبية</v-btn>
          </div>
        </v-card-subtitle>
      </v-card>
    </v-main>
  </v-app>
</template>

<script>
import api from '@/plugins/axios'
import { useAuthStore } from '@/stores/authStore'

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
  methods: {
    fillDemo() {
      this.email = 'john.doe@example.com'
      this.password = 'SecurePassword123'
    },

    gotoForgot() {
      if (this.$router) this.$router.push({ name: 'ForgotPassword' }).catch(()=>{})
    },

    async submit() {
      this.error = null
      if (!this.email || !this.password) {
        this.error = 'يرجى إدخال البريد الإلكتروني وكلمة المرور'
        return
      }

      this.isLoading = true
      try {
        // POST /auth/login
        const res = await api.post('https://project-management-barakah.vercel.app/auth/login', {
          email: this.email,
          password: this.password
        })

        // استخرج access_token و user من الاستجابة
        const token = res?.data?.access_token
        const user = res?.data?.user || null

        if (!token) {
          this.error = 'لم يستلم الخادم رمز المصادقة (access_token).'
          return
        }

        // حفظ في authStore
        const auth = useAuthStore()
        auth.setToken(token)
        if (user) auth.setUser(user)

        // تذكرني -> يمكن الإبقاء على التخزين الطويل في localStorage (authStore يفعل ذلك بالفعل)
        if (this.remember) {
          localStorage.setItem('access_token', token)
        }

        // توجيه للمشاريع (تأكد من اسم المسار في router)
        if (this.$router) this.$router.push({ name: 'Projects' }).catch(()=>{})
      } catch (err) {
        // رسالة خطأ مفيدة من الخادم أو رسالة عامة
        const serverMsg = err?.response?.data?.message || err?.response?.data || null
        this.error = serverMsg || 'فشل في تسجيل الدخول — تحقق من بياناتك'
        console.error('Login API error:', err)
      } finally {
        this.isLoading = false
      }
    }
  }
}
</script>

<style scoped>
.v-application { font-family: 'Manrope', system-ui, -apple-system, 'Segoe UI', Roboto; }
</style> -->
