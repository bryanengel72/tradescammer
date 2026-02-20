import { notFound } from "next/navigation";
import { getScammerById, getAllScammers } from "@/lib/scammers";
import ScammerHeader from "@/components/scammer/ScammerHeader";
import ScammerDetails from "@/components/scammer/ScammerDetails";
import ConnectionGraph from "@/components/scammer/ConnectionGraph";
import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";

export const revalidate = 300;

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const scammer = await getScammerById(id);
  if (!scammer) return { title: "Not Found" };
  return {
    title: `${scammer.name} - Scammer Profile`,
    description: `Profile for ${scammer.name}${scammer.company ? ` (${scammer.company})` : ""}. ${scammer.numberOfReports} reports filed.`,
  };
}

export default async function ScammerProfilePage({ params }: Props) {
  const { id } = await params;
  const scammer = await getScammerById(id);

  if (!scammer) {
    notFound();
  }

  const allScammers = await getAllScammers();
  const relatedScammers = allScammers.filter(
    (s) =>
      s.id !== scammer.id &&
      s.company &&
      scammer.company &&
      s.company.toLowerCase() === scammer.company.toLowerCase()
  );

  return (
    <div className="container-narrow py-12">
      <div className="mb-8 flex flex-wrap items-center gap-4">
        <Link
          href="/database"
          className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
        >
          <ArrowLeft size={14} />
          Back to Database
        </Link>
        <Link
          href="/report"
          className="inline-flex items-center gap-1 rounded bg-accent px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-accent-light"
        >
          <ShieldAlert size={14} />
          Report This Scammer
        </Link>
      </div>

      <ScammerHeader scammer={scammer} />

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ScammerDetails scammer={scammer} />
        </div>
        <div>
          <ConnectionGraph
            scammer={scammer}
            relatedScammers={relatedScammers}
          />
        </div>
      </div>
    </div>
  );
}
