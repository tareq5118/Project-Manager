<template>
  <v-app>
       <!-- <h2>pinia Tasks</h2> -->
      <!--  <div v-for="task in taskStore.tasks">
        <p>{{ task.title }}</p>
        <TaskDetails :task="task"/>
       </div> -->
       <div class="position-fixed">
         
      </div>
      <mainLayout/>
         <v-list-item  @click="changeTheme">
            {{ nextTheme }} Mode
          </v-list-item>

       <v-main>
  <router-view/>
  </v-main>
  </v-app>
</template>

<script >
import mainLayout from "./Layout/mainLayout.vue";
import { useAuthStore } from "./stores/authStore";
  // import {usersServices} from "./services/UsersServices.js"
  // import { useTaskStore } from "./stores/TaskStore.js";
// import {taskDetails} from "./components/taskDetails.vue"
import TaskDetails from "./components/taskDetails.vue";
import KanbanBoard from "./views/KanbanBoard.vue";
// import AppNavbar from "./Layout/appNavbar.vue";
  // export default{
  //   component:{ TaskDetails,mainLayout},
  //   setup ( ) {
  //     const taskStore=useTaskStore()
  //     return{ taskStore}
  //   },
      import { useTheme } from 'vuetify'
// import { Toaster } from 'vue-sonner'


export default {
    component:{ TaskDetails,mainLayout,},
// setup(){
//   const auth = useAuthStore();
//     auth.setAxiosHeaders()
// },
  data: () => ({
    drawer: true,
    items: [
      { text: 'Home', icon: 'mdi-home-outline', link: '/' },
      { text: 'Articles', icon: 'mdi-account-multiple', link: '/articles' },
      { text: 'Shared with me', icon: 'mdi-account-multiple', link: '/about' },
    ],
    theme: useTheme(),
  }),

  computed: {
    currentTheme() {
      return this.theme.name
    },
    nextTheme() {
      return this.currentTheme === 'light' ? 'dark' : 'light'
    },
    nextLang() {
      return this.$i18n.locale === 'en' ? 'ar' : 'en'
    }
  },

  methods: {
    changeTheme() {
      localStorage.setItem('theme', this.nextTheme)
      this.theme.change(this.nextTheme)
    },
    changeLang() {
      localStorage.setItem('lang', this.nextLang)
      this.$i18n.locale = this.nextLang
    }
  }
}
  
  // async function fetchData(){
  //   try {
  //     const response=await usersServices.getUsers();
  //     console.log(response);
      
  //   } catch (error) {
  //     console.log(error);
      
  //   }
  // } 
  // fetchData();
  
</script>
