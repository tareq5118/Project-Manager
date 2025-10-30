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
import Login2 from "@/views/Login2.vue";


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
  //   {
  //   path: "/KanbanBoard",
  //   component: KanbanBoard,
  //   name:"KanbanPage"
  // }, 
  {
  path: '/projects/:projectId/kanban',
  name: 'KanbanPage',
  component: () => import('@/views/KanbanBoard.vue'),
  props: true
},
 {
    path: "/invitationsPage",
    component:InvitationsPage,
  }, 
  {
    path: "/TasksDashboard",
    component:TasksDashboard,
  },
   {
    path: "/ProjectDashboardApi",
    name:"Projects",
    component:ProjectDashboardApi,

  }, 
   {
    path: "/Login2",
    name:"Login2",
    component:Login2,
  }, 
 
];


const router = createRouter({
  history: createWebHistory(), 
  routes,
});

export default router;
