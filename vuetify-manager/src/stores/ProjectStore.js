// import { defineStore } from "pinia";
// import axios from "axios";

// export const useProjectStore = defineStore("projects", {
//   state: () => ({
//     projects: [],
//     selectedProject: null,
//     isLoading: false,
//     error: null,
//   }),
//   getters: {
//     // count Projects
//     count: (state) => state.projects.length,

//     byStatus: (state) => (status) => {
//       if (!status || status === "All") return state.projects;
//       return state.projects.filter((p) => p.status === status);
//     },

//     filtered:
//       (state) =>
//       (query = "", status = null, start = null, end = null) => {
//         const q = (query || "").toLowerCase().trim();
//         const s = start ? new Date(start) : null;
//         const e = end ? new Date(end) : null;

//         return state.projects.filter((p) => {
//           if (status && status !== "All" && p.status !== status) return false;
//           if (q && !`${p.name} ${p.description}`.toLowerCase().includes(q))
//             return false;
//           const due = new Date(p.dueDate);
//           if (s && due < s) return false;
//           if (e && due > e) return false;
//           return true;
//         });
//       },
//   },
//   actions: {
//     // addProject(payload) {
//     //   this.projects.unshift(payload)
//     // },
//     // updateProjectByName(name, payload) {
//     //   const idx = this.projects.findIndex(p => p.name === name)
//     //   if (idx !== -1) this.projects.splice(idx, 1, { ...this.projects[idx], ...payload })
//     // },
//     // removeProjectByName(name) {
//     //   this.projects = this.projects.filter(p => p.name !== name)
//     // },
//     // async fetchFromApi(url) {
//     //   this.loading = true
//     //   this.error = null
//     //   try {
//     //     const res = await fetch(url)
//     //     const data = await res.json()
//     //            this.projects = data
//     //   } catch (err) {
//     //     this.error = err
//     //   } finally {
//     //     this.loading = false
//     //   }
//     // }
//     // GET /projects/:id
//     async fetchPojects() {
//       this.loading = true;
//       this.error = null;
//       try {
//         const response = await axios.get("/projects");
//         this.projects = response.data;
//       } catch (err) {
//         this.error = "Faild to fetch projects";
//         console.log("Error api", err);
//       } finally {
//         this.isLoading = false;
//       }
//     },
//     /////////
//     //  POST /projects
//     async createProject(newProject) {
//       this.isloading - true;
//       this.error = null;
//       try {
//         const respose = await axios.post("/projects", newProject);
//         this.fetchPojects();
//       } catch (err) {
//         this.err = "Faild to Create Project";
//         console.log("Errror Api Create", err);
//       } finally {
//         this.isloading = false;
//       }
//     },
//     //
//     // PATCH /projects/:id
//     async updateProject(projectId) {
//       this.isloading = true;
//       this.error = null;
//       try {
//         const response = await axios.patch(
//           `/projects/${projectId}`,
//           updateData
//         );

//         this.fetchPojects();
//       } catch (err) {
//         this.error(`Failde to Update Project ${projectId} `);
//         console.log("Error api update", err);
//       } finally {
//         this.isLoading = false;
//       }
//     },
//     ///
//     // DELETE /projects/:id
//     async deleteProject(projectId) {
//       this.isLoading = true;
//       this.error = null;
//       try {
//         await axios.delete(`/projects/${projectId}`);
//         this.fetchPojects();
//       } catch (err) {
//         this.error = `Failed to delete project${projectId}`;
//         console.log("Error Api delete", err);
//       } finally {
//         this.isloading = false;
//       }
//     },
//   },
// });
// src/stores/projectStore.js
import { defineStore } from 'pinia'
import api from '@/plugins/axios' 

export const useProjectStore = defineStore('projects', {
  state: () => ({
    projects: [],
    selectedProject: null,
    isLoading: false,
    error: null,
  }),

  getters: {
    // count Projects
    count: (state) => state.projects.length,

    byStatus: (state) => (status) => {
      if (!status || status === 'All') return state.projects
      return state.projects.filter((p) => p.status === status)
    },

    filtered:
      (state) =>
      (query = '', status = null, start = null, end = null) => {
        const q = (query || '').toLowerCase().trim()
        const s = start ? new Date(start) : null
        const e = end ? new Date(end) : null

        return state.projects.filter((p) => {
          if (status && status !== 'All' && p.status !== status) return false
          if (q && !`${p.name} ${p.description}`.toLowerCase().includes(q)) return false
          const due = new Date(p.dueDate)
          if (s && due < s) return false
          if (e && due > e) return false
          return true
        })
      },
  },

  actions: {
    // error(msg) {
    //   this.error = msg || null
    // },

    // GET /projects
    async fetchProjects() {
      this.isLoading = true
      this.error=null
      try {
        const res = await api.get('https://project-management-barakah.vercel.app/projects')
        this.projects = Array.isArray(res.data) ? res.data : []
        return this.projects
      } catch (err) {
        // // this.error('Failed to fetch projects')
        // console.error('API GET /projects error:', err)
        // throw err
      } finally {
        this.isLoading = false
      }
    },

    // POST /projects
    // newProject: { name, description, dueDate, ... }
    async createProject(newProject) {
      this.isLoading = true
      this.error=null
      try {
        const res = await api.post('https://project-management-barakah.vercel.app/projects', newProject)
        // إما إعادة جلب البيانات أو دفع المشروع حديثاً محلياً
        await this.fetchProjects()
        return res.data 
      } catch (err) {
        // this.error('Failed to create project')
        // console.error('API POST /projects error:', err)
        // throw err
      } finally {
        this.isLoading = false
      }
    },

    // PATCH /projects/:id
    // updateData: { name?, description?, dueDate?, status?, ... }
    async updateProject(projectId, updateData) {
      this.isLoading = true
      this.error=null
      try {
        const res = await api.patch(`https://project-management-barakah.vercel.app/projects/${projectId}`, updateData)
        await this.fetchProjects()
        return res.data
      } catch (err) {
       
      } finally {
        this.isLoading = false
      }
    },

    // DELETE /projects/:id
    async deleteProject(projectId) {
      this.isLoading = true
      this.error=null
      try {
        await api.delete(`https://project-management-barakah.vercel.app/projects/${projectId}`)
        await this.fetchProjects()
        return true
      } catch (err) {
        this.error(`Failed to delete project ${projectId}`)
        console.error(`API DELETE /projects/${projectId} error:`, err)
        throw err
      } finally {
        this.isLoading = false
      }
    },

    // GET /projects/:id (مساعد)
    async fetchProjectById(projectId) {
      this.isLoading = true
      this.error=null
      try {
        const res = await api.get(`/projects/${projectId}`)
        this.selectedProject = res.data
        return res.data
      } catch (err) {
        this.error(`Failed to fetch project ${projectId}`)
        console.error(`API GET /projects/${projectId} error:`, err)
        throw err
      } finally {
        this.isLoading = false
      }
    },
  },
})
