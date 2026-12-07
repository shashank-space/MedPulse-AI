import SearchBar from "../common/SearchBar";

export default function MedicineSearch({ value, onChange }) {
  return <SearchBar value={value} onChange={onChange} placeholder="Search medicines by name or category..." />;
}
