import api from "./api";
import { API_CONFIG, ROLES, STORAGE_KEYS } from "../utils/constants";

const USERS_KEY = STORAGE_KEYS.USERS;
const SESSION_KEY = STORAGE_KEYS.SESSION;

const getUsers = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

const createError = (message) => {
  const error = new Error(message);
  error.response = {
    data: { message },
  };
  return error;
};

const getSafeUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  phone: user.phone || "",
  role: String(user.role || ROLES.CITIZEN).toUpperCase(),
  specialization: user.specialization || "",
  facilityName: user.facilityName || "",
  vehicleType: user.vehicleType || "",
  location: user.location || {
    country: "India",
    state: "",
    city: "",
    pincode: "",
    latitude: null,
    longitude: null,
  },
});

const authService = {
  register: async (userData) => {
    if (!API_CONFIG.USE_MOCK) {
      const response = await api.post("/auth/register", userData);
      return response.data;
    }

    const users = getUsers();
    const email = String(userData.email || "").trim().toLowerCase();

    if (users.some((user) => user.email === email)) {
      throw createError("An account with this email already exists.");
    }

    const allowedRoles = [
      ROLES.CITIZEN,
      ROLES.PHARMACY,
      ROLES.PHC,
      ROLES.DOCTOR,
      ROLES.DELIVERY,
      ROLES.ADMIN,
    ];

    const normalizedRole = String(userData.role || "").toUpperCase();
    if (!allowedRoles.includes(normalizedRole)) {
      throw createError("Please select a valid account role.");
    }

    if (!userData.name?.trim() || !email || !userData.password) {
      throw createError("Please complete all required fields.");
    }

    if (String(userData.password).length < 6) {
      throw createError("Password must be at least 6 characters long.");
    }

    if (
      userData.confirmPassword !== undefined &&
      userData.password !== userData.confirmPassword
    ) {
      throw createError("Passwords do not match.");
    }

    const location = userData.location || {};
    if (
      !location.country?.trim() ||
      !location.state?.trim() ||
      !location.city?.trim() ||
      !/^\d{6}$/.test(location.pincode || "")
    ) {
      throw createError("Please provide a valid location.");
    }

    const newUser = {
      id: `user-${Date.now()}`,
      name: userData.name.trim(),
      email,
      phone: userData.phone?.trim() || "",
      password: userData.password,
      role: normalizedRole,
      specialization: userData.specialization?.trim() || "",
      facilityName: userData.facilityName?.trim() || "",
      vehicleType: userData.vehicleType?.trim() || "",
      createdAt: new Date().toISOString(),
      location: {
        country: location.country.trim(),
        state: location.state.trim(),
        city: location.city.trim(),
        pincode: location.pincode.trim(),
        latitude:
          typeof location.latitude === "number" ? location.latitude : null,
        longitude:
          typeof location.longitude === "number" ? location.longitude : null,
      },
    };

    saveUsers([...users, newUser]);

    // Sync newly registered user into Admin's user directory
    try {
      const adminUsers = JSON.parse(
        localStorage.getItem(STORAGE_KEYS.ADMIN_USERS) || "[]"
      );
      if (Array.isArray(adminUsers)) {
        const adminEntry = {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
          city: newUser.location.city,
          status: "ACTIVE",
          joined: newUser.createdAt.slice(0, 10),
        };
        localStorage.setItem(
          STORAGE_KEYS.ADMIN_USERS,
          JSON.stringify([adminEntry, ...adminUsers])
        );
      }
    } catch {
      // Ignore admin directory sync error
    }

    return {
      message: "Account created successfully. Please sign in.",
      user: getSafeUser(newUser),
    };
  },

  login: async (credentials) => {
    if (!API_CONFIG.USE_MOCK) {
      const response = await api.post("/auth/login", credentials);
      const session = response.data;
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      return session;
    }

    const users = getUsers();
    const email = String(credentials.email || "").trim().toLowerCase();

    const user = users.find((item) => item.email === email);
    if (!user) {
      throw createError(
        "No account found with this email. Please register first."
      );
    }

    if (user.password !== credentials.password) {
      throw createError("Incorrect password. Please try again.");
    }

    const session = {
      token: `auth-token-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      user: getSafeUser(user),
    };

    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
  },

  forgotPassword: async (email) => {
    if (!API_CONFIG.USE_MOCK) {
      const response = await api.post("/auth/forgot-password", { email });
      return response.data;
    }

    const users = getUsers();
    const normalized = String(email || "").trim().toLowerCase();
    const exists = users.some((u) => u.email === normalized);
    return {
      message: exists
        ? "Password reset instructions have been prepared for your registered email."
        : "If an account exists for this email, reset instructions will be sent.",
    };
  },

  resetPassword: async ({ token, password, email }) => {
    if (!API_CONFIG.USE_MOCK) {
      const response = await api.post("/auth/reset-password", {
        token,
        password,
      });
      return response.data;
    }

    if (email) {
      const users = getUsers();
      const updated = users.map((u) =>
        u.email === email.trim().toLowerCase() ? { ...u, password } : u
      );
      saveUsers(updated);
    }
    return { message: "Password updated successfully." };
  },

  verifyEmail: async (token) => {
    if (!API_CONFIG.USE_MOCK) {
      const response = await api.post("/auth/verify-email", { token });
      return response.data;
    }
    return { verified: true, message: "Email verified successfully." };
  },

  getProfile: async () => {
    if (!API_CONFIG.USE_MOCK) {
      const response = await api.get("/auth/me");
      return response.data;
    }

    const session = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    if (!session) {
      throw createError("No active session found.");
    }

    session.user = getSafeUser(session.user);
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session.user;
  },

  logout: async () => {
    if (!API_CONFIG.USE_MOCK) {
      try {
        await api.post("/auth/logout");
      } catch {
        // Ignore network errors on logout
      }
    }
    localStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER);
  },

  getSession: () => {
    try {
      const session = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
      if (session?.user) {
        session.user = getSafeUser(session.user);
      }
      return session;
    } catch {
      return null;
    }
  },
};

export default authService;
