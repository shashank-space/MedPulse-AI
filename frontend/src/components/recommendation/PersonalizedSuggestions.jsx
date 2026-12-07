import RecommendationList from "./RecommendationList";

export default function PersonalizedSuggestions({ suggestions = [] }) {
  return <RecommendationList items={suggestions} />;
}
