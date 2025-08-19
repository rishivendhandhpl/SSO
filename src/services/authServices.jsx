import api from "./api";

const authService = {
  signup: (data) => api.post("/api/signup", data),
  login: (data) => api.post("/api/login", data),
  logout: () => api.post("/auth/logout"),
  forgotPassword: (data) => api.post("/forgotpassword", data),
  resetpassword: (data) => api.post("/resetpassword", data),
signupWithGoogle: () => {
  window.location.href = `${import.meta.env.VITE_API_BASE_URL}/auth/google`;
},
activateAccount: (token) => api.get(`/api/activate?token=${token}`)


};

export default authService;
