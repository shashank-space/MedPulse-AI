export const initialMedicineState = {
  catalog: [],
  selected: null,
  loading: false,
};

export function medicineReducer(state = initialMedicineState, action) {
  switch (action.type) {
    case "medicine/setCatalog":
      return { ...state, catalog: action.payload };
    case "medicine/select":
      return { ...state, selected: action.payload };
    default:
      return state;
  }
}
