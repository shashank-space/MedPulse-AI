export const initialInventoryState = {
  items: [],
  loading: false,
  error: null,
};

export function inventoryReducer(state = initialInventoryState, action) {
  switch (action.type) {
    case "inventory/setItems":
      return { ...state, items: action.payload, loading: false };
    default:
      return state;
  }
}
