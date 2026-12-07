export const initialRecommendationState = {
  suggestions: [],
  loading: false,
};

export function recommendationReducer(state = initialRecommendationState, action) {
  switch (action.type) {
    case "recommendations/set":
      return { ...state, suggestions: action.payload, loading: false };
    default:
      return state;
  }
}
