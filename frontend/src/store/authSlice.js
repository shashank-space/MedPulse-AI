export const initialAuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

export function authReducer(state = initialAuthState, action) {
  switch (action.type) {
    case "auth/setSession":
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: Boolean(action.payload.token && action.payload.user),
        error: null,
      };
    case "auth/logout":
      return { ...initialAuthState };
    case "auth/setError":
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
}
