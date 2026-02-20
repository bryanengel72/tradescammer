import { Suspense } from "react";
import { searchScammers } from "@/lib/scammers";
import { SearchParams } from "@/lib/types";
import DatabaseControls from "@/components/database/DatabaseControls";
import ScammerTable from "@/components/database/ScammerTable";
import Pagination from "@/components/database/Pagination";

export const revalidate = 300;

export const metadata = {
  title: "Scammer Database",
  description:
    "Search the TradeScam database of known scammers in the import/export trade industry.",
};

interface Props {
  searchParams: Promise<SearchParams>;
}

async function DatabaseContent({ searchParams }: Props) {
  const params = await searchParams;
  const { scammers, total, totalPages, countries } =
    await searchScammers(params);

  return (
    <>
      <p className="mb-8 text-gray-600">
        Showing {total.toLocaleString()} documented{" "}
        {total === 1 ? "scammer" : "scammers"} in the import/export trade
        industry.
      </p>

      <Suspense>
        <DatabaseControls countries={countries} />
      </Suspense>

      <div className="mt-6">
        <ScammerTable scammers={scammers} />
      </div>

      <Suspense>
        <Pagination
          currentPage={parseInt(params.page || "1", 10)}
          totalPages={totalPages}
        />
      </Suspense>
    </>
  );
}

export default async function DatabasePage(props: Props) {
  return (
    <div className="container-narrow py-12">
      <h1 className="mb-2 text-3xl font-bold text-primary md:text-4xl">
        Trade Scammer Database
      </h1>
      <Suspense
        fallback={
          <div className="py-20 text-center text-gray-500">
            Loading database...
          </div>
        }
      >
        <DatabaseContent searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}
