import SearchBar from "../common/SearchBar";

export default function LocationSearch({ value, onChange }) {
  return <SearchBar value={value} onChange={onChange} placeholder="Search city, pincode, or pharmacy..." />;
}
