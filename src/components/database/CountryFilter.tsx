"use client";

interface CountryFilterProps {
  countries: string[];
  selected: string;
  onChange: (country: string) => void;
}

export default function CountryFilter({
  countries,
  selected,
  onChange,
}: CountryFilterProps) {
  return (
    <select
      value={selected}
      onChange={(e) => onChange(e.target.value)}
      className="rounded border border-gray-300 px-3 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
    >
      <option value="">All Countries</option>
      {countries.map((country) => (
        <option key={country} value={country}>
          {country}
        </option>
      ))}
    </select>
  );
}
