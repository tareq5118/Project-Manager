<template>
  <v-card
    class="rounded-xl pa-4"
    elevation="2"
    
  >
    <v-card-title  @click="openKanban"
    style="cursor: pointer">{{ project.name }}</v-card-title>
    <v-card-subtitle>{{ project.description }}</v-card-subtitle>

    <v-card-text>
      <div>تاريخ الاستحقاق: {{ project.dueDate }}</div>
      <div>الحالة: {{}}</div>
    </v-card-text>

    <v-card-actions>
      <v-btn variant="text" color="primary" @click="$emit('edit', project)">
        <v-icon start>mdi-pencil</v-icon>
        تعديل
      </v-btn>

      <v-btn
        variant="text"
        color="error"
        :loading="isLoading"
        @click="remove(project.id)"
      >
        <v-icon start>mdi-delete</v-icon>
        حذف
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script>
import { mapActions, mapState } from "pinia";
import { useProjectStore } from "@/stores/ProjectStore";

export default {
  name: "ProjectCard",
  props: { project: Object },
  computed: {
    ...mapState(useProjectStore, ["isLoading", "projects"]),
    projectFromStore() {
      return (
        this.projects.find((p) => p.id === this.project.id) || this.project
      );
    },
  },
  methods: {
    ...mapActions(useProjectStore, ["deleteProject"]),
    remove(id) {
      if (confirm("هل أنت متأكد من حذف هذا المشروع؟")) {
        this.deleteProject(id);
      }
    },
    openKanban() {
      this.$router.push({
        name: "KanbanPage",
        params: { projectId: this.projectFromStore.id },
      });
    },
  },
};
</script>
