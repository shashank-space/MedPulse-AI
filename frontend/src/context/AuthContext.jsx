import { createContext, useState } from "react";
import authService from "../services/authService";
import { STORAGE_KEYS } from "../utils/constants";

export const AuthContext = createContext(null);

function getInitialSession() {
  const session = authService.getSession();
  if (session?.token && session?.user) {
    localStorage.setItem(STORAGE_KEYS.TOKEN, session.token);
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(session.user));
    return session;
  }
  return { token: null, user: null };
}

export function AuthProvider({ children }) {
  const initialSession = getInitialSession();
  const [user, setUser] = useState(initialSession.user);
  const [token, setToken] = useState(initialSession.token);
  const [loading] = useState(false);

  const persistSession = (session) => {
    setToken(session.token);
    setUser(session.user);
    localStorage.setItem(STORAGE_KEYS.TOKEN, session.token);
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(session.user));
  };

  const login = async (credentials) => {
    const response = await authService.login(credentials);
    persistSession(response);
    return response;
  };

  const register = async (userData) => {
    return await authService.register(userData);
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
    setToken(null);
  };

  const value = {
    user,
    token,
    loading,
    isAuthenticated: Boolean(token && user),
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
