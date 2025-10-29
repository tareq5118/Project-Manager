import { defineStore } from "pinia";

export const useStutusStore = defineStore("status", {
  state: () => ({
    statuses: [],
    isLoading:false,
    error:null,
  }),
  getters:{
    getcolorById:(state)=>(statusId)=>{
        const status=state.statuses.find(stat=>stat.id==statusId);
        return status?status.color:'#b3aeaeff'
    },
  },
  actions:{
    fetchStatues(){
        this.isLoading=true;
        this.error=null;
        try {
            const response= axios.get( `/task-status`);
            this.statuses=response.data;

        } catch (err) {
            this.err='faild to fatch task statues'
            console.log('api error',err);
            
        }
        finally{
            this.isLoading=false;

        }
    },
    ///////////////
    createStatus(statusData){
        this.isLoading=true;
        this.error=null;
        try {
            const response= axios.post(`/task-status`,statusData)
            const newStatus=response.data;
            this.statuses.push(newStatus)
        } catch (err) {
            this.error='faild to create new task';
            console.log("api error is",err);
            
        } finally{
            this.isloading=false;
        }
    }
  }
});
