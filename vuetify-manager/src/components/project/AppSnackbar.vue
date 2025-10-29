<template>
  <v-snackbar v-model="model.show" :color="model.color" :timeout="timeout" location="bottom end">
    {{ model.text }}
  </v-snackbar>
</template>

<script>
export default {
  name: 'AppSnackbar',
  props: {
    model: { type: Object, required: true },
    timeout: { type: Number, default: 3000 }
  }
}
</script>
