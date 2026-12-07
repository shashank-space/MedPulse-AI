import RecommendationCard from "./RecommendationCard";

export default function RecommendationList({ items = [] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, idx) => (
        <RecommendationCard key={item.id || idx} {...item} />
      ))}
    </div>
  );
}
