// import { defineStore } from 'pinia'

// /**
//  * invitationStore (local only)
//  * كل دعوة: { id, senderId, receiverId, projectId, status, createdAt, updatedAt }
//  * status: 'PENDING' | 'ACCEPTED' | 'REJECTED'
//  */
// export const useInvitationStore = defineStore('invitations', {
//   state: () => ({
//     invitations: [
//       // مثال بيانات ابتدائية
//       {
//         id: 1,
//         senderId: 1,
//         receiverId: 2,
//         projectId: 1,
//         status: 'PENDING',
//         createdAt: '2025-01-15T10:00:00Z',
//         updatedAt: '2025-01-15T10:00:00Z'
//       }
//     ],
//     nextId: 2,
//     error: null
//   }),

//   getters: {
//     // إرجاع كل الدعوات
//     all: (state) => state.invitations,
//     // جلب دعوة بحسب id
//     getById: (state) => (id) => state.invitations.find(i => i.id === id) ?? null,
//     // جلب دعوات حسب الحالة
//     byStatus: (state) => (status) => state.invitations.filter(i => i.status === status)
//   },

//   actions: {
//     addInvitation(payload) {
//       // تحقق بسيط: sender, receiver, project موجودين
//       const senderId = Number(payload.senderId) || null
//       const receiverId = Number(payload.receiverId) || null
//       const projectId = Number(payload.projectId) || null

//       if (!senderId || !receiverId || !projectId) {
//         this.error = 'senderId, receiverId and projectId are required'
//         return null
//       }

//       const now = new Date().toISOString()
//       const inv = {
//         id: this.nextId++,
//         senderId,
//         receiverId,
//         projectId,
//         status: payload.status || 'PENDING',
//         createdAt: now,
//         updatedAt: now
//       }

//       this.invitations.push(inv)
//       this.error = null
//       return inv
//     },

//     updateInvitation(id, payload) {
//       const idx = this.invitations.findIndex(i => i.id === id)
//       if (idx === -1) {
//         this.error = `Invitation ${id} not found`
//         return null
//       }
//       const updated = {
//         ...this.invitations[idx],
//         ...payload,
//         updatedAt: new Date().toISOString()
//       }
//       this.invitations.splice(idx, 1, updated)
//       this.error = null
//       return updated
//     },

//     removeInvitation(id) {
//       const before = this.invitations.length
//       this.invitations = this.invitations.filter(i => i.id !== id)
//       const removed = this.invitations.length < before
//       if (!removed) this.error = `Invitation ${id} not found`
//       else this.error = null
//       return removed
//     },

//     acceptInvitation(id) {
//       return this.updateInvitation(id, { status: 'ACCEPTED' })
//     },

//     rejectInvitation(id) {
//       return this.updateInvitation(id, { status: 'REJECTED' })
//     },

//     // مساعدة لإعادة تهيئة (اختياري للاختبار)
//     reset(invitations = []) {
//       this.invitations = Array.isArray(invitations) ? invitations : []
//       this.nextId = this.invitations.length ? Math.max(...this.invitations.map(i => i.id)) + 1 : 1
//       this.error = null
//     }
//   }
// })
// //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
import InvitationsPage from "@/views/InvitationsPage.vue";
import { defineStore } from "pinia";

export const useInvitationStore = defineStore("Invitation", {
  state: () => ({
    invitations: [],
    isloading: false,
    error: null,
  }),
  getters: {},
  actions: {
    fetchInvitation() {
      this.isloading = true;
      this.error = null;
      try {
        const response = axios.get("/invitations");
        this.invitations = response.data;
      } catch (err) {
        this.error = "faild fetch";
        console.log("fetchis error", err);
      } finally {
        this.isloading = false;
      }
    },
    sendInvitation(invitationData) {
      this.loading = true;
      this.erro = null;
      try {
        const { receiverId, projectId } = invitationData;
        const response = axios.post("/invtations", { receiverId, projectId });
        const newInvitation = response.data;
        this.invitations.unshift(newInvitation);
      } catch (err) {
        this.errro='Faild send invations'
        console.log("send error ",err);
        
      }finally{
        this.isloading=false;

      }
    },
    updateInvationsStatus(invitationId,action){
this.isloading=true;
this.error=null;

    }
  },
});
