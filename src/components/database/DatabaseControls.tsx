"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback } from "react";
import SearchBar from "./SearchBar";
import CountryFilter from "./CountryFilter";
import SortControls from "./SortControls";

interface Props {
  countries: string[];
}

export default function DatabaseControls({ countries }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const updateParams = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      params.delete("page");
      router.push(`${pathname}?${params.toString()}`);
    },
    [router, pathname, searchParams]
  );

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center">
      <SearchBar
        defaultValue={searchParams.get("query") || ""}
        onSearch={(q) => updateParams("query", q)}
      />
      <CountryFilter
        countries={countries}
        selected={searchParams.get("country") || ""}
        onChange={(c) => updateParams("country", c)}
      />
      <SortControls
        currentSort={searchParams.get("sort") || ""}
        currentOrder={
          (searchParams.get("order") as "asc" | "desc") || "asc"
        }
        onSort={(sort, order) => {
          const params = new URLSearchParams(searchParams.toString());
          if (sort) {
            params.set("sort", sort);
            params.set("order", order);
          } else {
            params.delete("sort");
            params.delete("order");
          }
          params.delete("page");
          router.push(`${pathname}?${params.toString()}`);
        }}
      />
    </div>
  );
}
