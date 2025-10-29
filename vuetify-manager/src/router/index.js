// src/router/index.js
import { createRouter, createWebHistory } from "vue-router";
import Dashboard from "../views/Dashboard.vue";
import Login from "@/views/Login.vue";
import Register from "@/views/Register.vue";
import Tasks from "@/views/Tasks.vue";
import ProjectDashboard from "@/views/ProjectDashboard.vue";
import KanbanBoard from "@/views/KanbanBoard.vue";
import InvitationsPage from "@/views/InvitationsPage.vue";
import TasksDashboard from "@/views/TasksDashboard.vue";
import ProjectDashboardApi from "@/views/ProjectDashboardApi.vue";


const routes = [
  {
    path: "/",
    component: Dashboard,
  },
  {
    path: "/login",
    component: Login,
  },
  {
    path: "/register",
    component: Register,
  },
  {
    path: "/projectsDashboard",
    component: ProjectDashboard,
  },
  {
    path: "/tasks",
    component: Tasks,
  },
    {
    path: "/KanbanBoard",
    component: KanbanBoard,
  }, 
 {
    path: "/invitationsPage",
    component:InvitationsPage,
  }, 
  {
    path: "/TasksDashboard",
    component:TasksDashboard,
  }, {
    path: "/ProjectDashboardApi",
    component:ProjectDashboardApi,
  }, 
 
];


const router = createRouter({
  history: createWebHistory(), 
  routes,
});

export default router;
