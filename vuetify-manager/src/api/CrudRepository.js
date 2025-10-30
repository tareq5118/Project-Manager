// import Repository from "./Repository";

// export class CrudRepository {
//   constructor(endpoint) {
//     this.endpoint = endpoint;
//   }

//   async get() {
//     const response = await Repository.get(this.endpoint);
//     return response.data;
//   }

//   async show(id) {
//     const response = await Repository.get(`${this.endpoint}/${id}`);
//     return response.data;
//   }

//   async post(data) {
//     const response = await Repository.post(this.endpoint, data);
//     return response.data;
//   }

//   async update(id, data) {
//     const response = await Repository.patch(`${this.endpoint}/${id}`, data);
//     return response.data;
//   }

//   async delete(id) {
//     await Repository.delete(`${this.endpoint}/${id}`);
//   }
// }
