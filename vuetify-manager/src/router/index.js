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
// import Login2 from "@/views/Login2.vue";
import MainLayout from "@/Layout/mainLayout.vue";
import Profile from "@/views/Profile.vue";


const routes = [
  {
    path:'/t',
    component:MainLayout,
    children:[  {
    path: "/ProjectDashboardApi",
    name:"Projects",
    component:ProjectDashboardApi,

  } ],
  },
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
  }, {
    path: "/profile",
    component: Profile,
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
  //  {
  //   path: "/ProjectDashboardApi",
  //   name:"Projects",
  //   component:ProjectDashboardApi,

  // }, 
    {
    path: "/Dashboard",
    name:"Dashboard",
    component:Dashboard,
  }, 
 
];


const router = createRouter({
  history: createWebHistory(), 
  routes,
});

export default router;
