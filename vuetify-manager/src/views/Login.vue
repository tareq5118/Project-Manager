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
            <!-- Username -->
            <v-text-field
              v-model="state.username"
              label="Username"
              :error-messages="v$.username.$errors.map(e => e.$message)"
              required
              @blur="v$.username.$touch"
              @input="v$.username.$touch"
              outlined
              class="mb-4"
            />

            <!-- Password -->
            <v-text-field
              v-model="state.password"
              label="Password"
              type="password"
              :error-messages="v$.password.$errors.map(e => e.$message)"
              required
              @blur="v$.password.$touch"
              @input="v$.password.$touch"
              outlined
              class="mb-4"
            />

            <!-- Forgot Password -->
            <div class="text-right mb-6">
              <a href="#" class="text-primary text-sm" @click.prevent>Forgot your password?</a>
            </div>

            <!-- Buttons -->
            <v-row>
              <v-col cols="12" class="d-flex gap-4">
                <v-btn color="primary" class="flex-grow-1" type="submit">Log In</v-btn>
                <v-btn variant="outlined" class="flex-grow-1" @click="clear">Clear</v-btn>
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
import { reactive, toRefs } from "vue"
import { useVuelidate } from "@vuelidate/core"

export default {
  name: "LoginForm",
  setup() {
    const state = reactive({
      username: "",
      password: "",
    })

    const rules = {
      username: {
        required: (value) => !!value || "Username is required",
        minLength: (value) =>
          (value && value.length >= 3) || "Username must be at least 3 characters",
      },
      password: {
        required: (value) => !!value || "Password is required",
        minLength: (value) =>
          (value && value.length >= 6) || "Password must be at least 6 characters",
      },
    }

    const v$ = useVuelidate(rules, state)

    const onSubmit = async () => {
      const isValid = await v$.$validate()
      if (!isValid) return
      alert(`Welcome ${state.username}!`)
    }

    const clear = () => {
      v$.$reset()
      state.username = ""
      state.password = ""
    }

    return { ...toRefs(state), v$, clear, onSubmit, state }
  },
}
</script>

<style scoped>
.text-medium-emphasis {
  color: rgba(0, 0, 0, 0.6);
}
</style>
