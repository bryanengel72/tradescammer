"use client";

import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { useDebounce } from "@/hooks/useDebounce";

interface SearchBarProps {
  defaultValue: string;
  onSearch: (query: string) => void;
}

export default function SearchBar({ defaultValue, onSearch }: SearchBarProps) {
  const [value, setValue] = useState(defaultValue);
  const debouncedValue = useDebounce(value, 400);

  useEffect(() => {
    if (debouncedValue !== defaultValue) {
      onSearch(debouncedValue);
    }
  }, [debouncedValue, defaultValue, onSearch]);

  return (
    <div className="relative flex-1">
      <Search
        size={16}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search by name, company, country..."
        className="w-full rounded border border-gray-300 py-2.5 pl-10 pr-4 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
      />
    </div>
  );
}
