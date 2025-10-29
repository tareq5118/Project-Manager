<template>
  <v-container class="fill-height pa-0" fluid>
    <v-row align="center" justify="center" class="signup-bg">
      <v-col cols="12" md="6" lg="4">
        <v-card class="pa-6 signup-card" elevation="10">
          <div class="text-center mb-4">
            <v-icon size="48" color="primary">mdi-clipboard-check-outline</v-icon>
            <h3 class="mt-2 card-title">ProjectFlow</h3>
          </div>

          <v-tabs v-model="tab" background-color="transparent" grow class="tabs-dark">
            <v-tab class="tab-label">Sign Up</v-tab>
            <v-tab class="tab-label" @click="$router.push('/login')">Log In</v-tab>
          </v-tabs>

          <v-divider class="my-4 divider-dark"></v-divider>

          <h4 class="text-center mb-6 heading-dark">Create a New Account</h4>

          <v-form ref="formRef" v-model="valid" lazy-validation>
            <v-text-field
              v-model="form.fullName"
              label="Full Name"
              placeholder="Enter your full name"
              :rules="[rules.required]"
              dense
              variant="outlined"
              class="field-dark"
              hide-details="auto"
            />

            <v-text-field
              v-model="form.email"
              label="Email"
              placeholder="Enter your email address"
              :rules="[rules.required, rules.email]"
              dense
              variant="outlined"
              class="field-dark mt-4"
              hide-details="auto"
            />

            <v-text-field
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              label="Password"
              placeholder="Enter your password"
              :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
              @click:append-inner="togglePassword"
              :rules="[rules.required, rules.minPass]"
              dense
              variant="outlined"
              class="field-dark mt-4"
              hide-details="auto"
            />

            <div class="error-text mb-4" v-if="passwordError">
              Password must be at least 8 characters, with one uppercase, one lowercase, and one number.
            </div>

            <v-text-field
              v-model="form.confirmPassword"
              :type="showConfirm ? 'text' : 'password'"
              label="Confirm Password"
              placeholder="Confirm your password"
              :append-inner-icon="showConfirm ? 'mdi-eye' : 'mdi-eye-off'"
              @click:append-inner="toggleConfirm"
              :rules="[rules.required, rules.matchPass]"
              dense
              variant="outlined"
              class="field-dark mb-6"
              hide-details="auto"
            />

            <v-btn block class="mb-4 sign-btn" large @click="submit" :disabled="!valid">
              Sign Up
            </v-btn>

            <div class="text-center mb-3 small-text">
              Already have an account?
              <a @click.prevent="$router.push('/login')" class="link-primary"> Log In</a>
            </div>

            <v-divider class="my-4 divider-dark"></v-divider>

          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: 'SignupView',
  data() {
    return {
      tab: 0,
      valid: false,
      form: {
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
      },
      showPassword: false,
      showConfirm: false,
      rules: {
        required: (v) => !!v || 'Required',
        email: (v) => /\S+@\S+\.\S+/.test(v) || 'E-mail must be valid',
        minPass: (v) => (v && v.length >= 8) || 'Password must be at least 8 characters',
        matchPass: (v) => v === (this && this.form ? this.form.password : '') || 'Passwords must match',
      },
    }
  },
  computed: {
    passwordError() {
      const p = this.form.password
      if (!p) return false
      return !(/[A-Z]/.test(p) && /[a-z]/.test(p) && /[0-9]/.test(p) && p.length >= 8)
    },
  },
  methods: {
    togglePassword() {
      this.showPassword = !this.showPassword
    },
    toggleConfirm() {
      this.showConfirm = !this.showConfirm
    },
    submit() {
      if (this.passwordError) return
      if (this.$refs.formRef) {
        this.$refs.formRef.validate()
      }
      if (this.valid) {
        console.log('Form submitted:', this.form)
        this.$router.push('/login')
      }
    },
  },
}
</script>

<style scoped>
.signup-bg {
  background-color: inherit !important;
  min-height: 100vh;
}

.signup-card {
  background-color: #101922 !important;
  color: #F5F7FA;
  border-radius: 12px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.4);
}

.card-title {
  color: #F5F7FA;
  font-weight: 700;
  font-size: 1.2rem;
}

.heading-dark {
  color: #F5F7FA;
  font-weight: 600;
}

.tabs-dark .v-tab {
  color: rgba(245, 247, 250, 0.7);
}
.tabs-dark .v-tab.v-tab--selected {
  color: #3A7DFF !important;
}

.divider-dark {
  border-color: rgba(255, 255, 255, 0.08) !important;
}

/**/
.field-dark :deep(.v-field) {
  background-color: #0f1720 !important;
  color: #F5F7FA !important;
}

.field-dark :deep(input) {
  color: #F5F7FA !important;
}

.field-dark :deep(.v-field__outline) {
  color: rgba(255, 255, 255, 0.15) !important;
  border-color: rgba(255, 255, 255, 0.12) !important;
}

.field-dark :deep(input::placeholder) {
  color: rgba(255, 255, 255, 0.45);
}

/**/
.sign-btn {
  background-color: #3A7DFF !important;
  color: white !important;
  font-weight: 600;
  border-radius: 8px;
  box-shadow: 0 6px 18px rgba(58, 125, 255, 0.25);
}

/* */
.alt-btn {
  border-color: rgba(255, 255, 255, 0.15) !important;
  color: #F5F7FA !important;
}
.alt-btn .v-icon {
  color: #F5F7FA !important;
}

.error-text {
  color: #ff6b6b;
  font-size: 0.75rem;
}

.link-primary {
  color: #7AA7FF;
  text-decoration: none;
  margin-left: 4px;
}
.link-primary:hover {
  text-decoration: underline;
}

/* */
.small-text {
  color: rgba(245, 247, 250, 0.75);
}
</style>
