import Link from "next/link";
import Image from "next/image";
import { Scammer } from "@/lib/types";
import Badge from "@/components/ui/Badge";
import { ExternalLink } from "lucide-react";

interface Props {
  scammers: Scammer[];
}

export default function ScammerTable({ scammers }: Props) {
  if (scammers.length === 0) {
    return (
      <div className="rounded border border-gray-200 py-16 text-center text-gray-500 animate-fade-in">
        <p className="text-lg font-medium">No scammers found</p>
        <p className="mt-1 text-sm">Try adjusting your search or filter criteria.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded border border-gray-200 animate-fade-in">
      <table className="w-full text-left text-sm">
        <thead className="bg-primary text-white">
          <tr>
            <th className="px-4 py-3 font-medium">Photo</th>
            <th className="px-4 py-3 font-medium">Name</th>
            <th className="hidden px-4 py-3 font-medium md:table-cell">Nickname</th>
            <th className="hidden px-4 py-3 font-medium lg:table-cell">Company</th>
            <th className="hidden px-4 py-3 font-medium md:table-cell">Country</th>
            <th className="px-4 py-3 font-medium">Reports</th>
            <th className="px-4 py-3 font-medium">Details</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {scammers.map((scammer, index) => (
            <tr
              key={scammer.id}
              className="animate-table-row transition-all hover:bg-blue-50/40 hover:shadow-sm group"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <td className="px-4 py-3">
                {scammer.photoUrl ? (
                  <Image
                    src={scammer.photoUrl}
                    alt={scammer.name}
                    width={40}
                    height={40}
                    className="h-10 w-10 rounded-full object-cover ring-2 ring-transparent group-hover:ring-primary/20 transition-all"
                  />
                ) : (
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary transition-transform group-hover:scale-110">
                    {scammer.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </div>
                )}
              </td>
              <td className="px-4 py-3 font-medium text-gray-900">{scammer.name}</td>
              <td className="hidden px-4 py-3 text-gray-600 md:table-cell">{scammer.nickname || "—"}</td>
              <td className="hidden px-4 py-3 text-gray-600 lg:table-cell">{scammer.company || "—"}</td>
              <td className="hidden px-4 py-3 text-gray-600 md:table-cell">{scammer.country || "—"}</td>
              <td className="px-4 py-3">
                <Badge count={scammer.numberOfReports} />
              </td>
              <td className="px-4 py-3">
                <Link
                  href={`/scammer/${scammer.id}`}
                  className="inline-flex items-center gap-1 text-primary transition-all hover:gap-2 hover:underline"
                >
                  View <ExternalLink size={12} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
