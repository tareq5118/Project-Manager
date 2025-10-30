// import axios from 'axios';

// // const token = localStorage.getItem('token');

// const Repository = axios.create({
//   baseURL: import.meta.env.VITE_API_URL || 'https://api.example.com',
//   headers: {
//     Accept: 'application/json',
//     // Authorization: token ? `Bearer ${token}` : null,
//   },
// });

// Repository.interceptors.request.use(
//   (config) => {
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// Repository.interceptors.response.use(
//   (response) => {
//     return response;
//   },
//   (error) => {
//     console.log(error);
//     return Promise.reject(error);
//   }
// );

// export default Repository