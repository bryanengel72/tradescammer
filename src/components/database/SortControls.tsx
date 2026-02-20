"use client";

interface SortControlsProps {
  currentSort: string;
  currentOrder: "asc" | "desc";
  onSort: (sort: string, order: "asc" | "desc") => void;
}

export default function SortControls({
  currentSort,
  currentOrder,
  onSort,
}: SortControlsProps) {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    if (!val) {
      onSort("", "asc");
      return;
    }
    const [sort, order] = val.split(":");
    onSort(sort, order as "asc" | "desc");
  };

  const currentValue = currentSort
    ? `${currentSort}:${currentOrder}`
    : "";

  return (
    <select
      value={currentValue}
      onChange={handleChange}
      className="rounded border border-gray-300 px-3 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
    >
      <option value="">Sort By</option>
      <option value="name:asc">Name (A-Z)</option>
      <option value="name:desc">Name (Z-A)</option>
      <option value="numberOfReports:desc">Most Reports</option>
      <option value="numberOfReports:asc">Fewest Reports</option>
      <option value="country:asc">Country (A-Z)</option>
      <option value="company:asc">Company (A-Z)</option>
    </select>
  );
}
