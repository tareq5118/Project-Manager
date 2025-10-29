import axios from "axios";
import { defineStore } from "pinia";

export const useTaskStore=defineStore('taskStore',{
    state:()=>({
       tasks:[],
       selectedTask:null,
       isloading:false,
       error:null,


    }),
    actions:{
        fetchTasksByProject(projectId){
            this.isloading=true;
            this.error=null;
            this.tasks=[];
            try {
                const response =  axios.get(`/tasks/project/${projectId}`);
                this.tasks=response.data;
            } catch (err) {
                this.error='Failed to fetch';
console.log('is error',err);

            }finally{
                this.isloading=false;

            }
        },
        ////
        fetchTaskById(taskId){
            this.isloading=true;
            this.error=null;
            this.selectedTask=null;
            try {
                const response=axios.get(`/tasks/${taskId}`);
                this.selectedTask=response.data;
            } catch (err) {
                this.error='not found taskId'
                console.log('this error',err);
            
                
            }finally{
                this.isloading=false;
            }
        },
        ///
        updateTask(taskId,upadateData){
this.isloading=true;
this.error=null;
try {
    const response=axios.patch(`/task/${taskId}`,upadateData);
    const updateTask=response.data;
    
    const index=this.tasks.findIndex(i=>i.id==taskId);
    if(index !== -1){
this.tasks[index]=updateTask;
if(this.selectedTask && this.selectedTask.id == taskId){
this.selectedTask=updateTask;
}
    }
} catch (err) {
    this.error="Faild to update the task"
    console.log('Api error is',err);
    
}finally{
    this.isloading=false;
}
        },
        deleteTask(taskId){
this.loading=true;
this.error=null;
try {
    axios.delete(`/task/${taskId}`);
    this.tasks=this.tasks.filter(task=>task.is==taskId);

    
} catch (err) {
    this.error="faild to delete";
    console.log('api error delete',err);
    
}finally{
    this.isloading=false;

}
        }
    }
})