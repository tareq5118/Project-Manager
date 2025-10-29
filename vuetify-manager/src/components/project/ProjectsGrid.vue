<template>
  <v-row>
    <v-col cols="12" v-if="isLoading">
      <v-skeleton-loader type="card, paragraph" />
    </v-col>

    <v-col cols="12" v-if="!isLoading && projects.length === 0">
      <v-alert type="info" variant="tonal" class="text-center">
        لا توجد مشاريع بعد.
      </v-alert>
    </v-col>

    <v-col
      v-for="p in projects"
      :key="p.id"
      cols="12"
      sm="6"
      md="4"
    >
      <ProjectCard :project="p" @edit="$emit('edit', p)" />
    </v-col>
  </v-row>
</template>

<script>
import { useProjectStore } from '@/stores/ProjectStore'
import { mapState } from 'pinia'
import ProjectCard from './ProjectCard.vue'

export default {
  name: 'ProjectsGrid',
  components: { ProjectCard },
  computed: {
    ...mapState(useProjectStore, ['projects', 'isLoading','error'])
  }
}
</script>
