<template>
    <v-card class="d-flex justify-space-between ">   
<h3>{{ task.title }}</h3>
<v-card-item>
<i>X</i>

<i>❤️</i>
</v-card-item>
    </v-card>
</template>

<script>
    export default {
        props:['task']
    }
</script>