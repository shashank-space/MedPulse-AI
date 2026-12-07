import api, { executeWithFallback } from "./axios";
import authService from "../services/authService";

const authApi = {
  login: (credentials) => authService.login(credentials),
  register: (payload) => authService.register(payload),
  logout: () => authService.logout(),
  getProfile: () => authService.getProfile(),
  forgotPassword: (email) => authService.forgotPassword(email),
  resetPassword: (payload) => authService.resetPassword(payload),
  verifyEmail: (token) => authService.verifyEmail(token),
  refreshToken: () =>
    executeWithFallback(
      () => api.post("/auth/refresh"),
      () => authService.getSession()
    ),
};

export default authApi;
