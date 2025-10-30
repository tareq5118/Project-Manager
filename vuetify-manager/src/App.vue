<template>
  <v-app>
       <!-- <h2>pinia Tasks</h2> -->
      <!--  <div v-for="task in taskStore.tasks">
        <p>{{ task.title }}</p>
        <TaskDetails :task="task"/>
       </div> -->
<router-view/>
  </v-app>
</template>

<script >
  // import {usersServices} from "./services/UsersServices.js"
  import { useTaskStore } from "./stores/TaskStore.js";
// import {taskDetails} from "./components/taskDetails.vue"
import TaskDetails from "./components/taskDetails.vue";
import KanbanBoard from "./views/KanbanBoard.vue";
  export default{
    component:{ TaskDetails},
    setup ( ) {
      const taskStore=useTaskStore()
      return{ taskStore}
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
