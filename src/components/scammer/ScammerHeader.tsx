import Image from "next/image";
import { Scammer } from "@/lib/types";
import Badge from "@/components/ui/Badge";

interface Props {
  scammer: Scammer;
}

export default function ScammerHeader({ scammer }: Props) {
  return (
    <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
      {/* Avatar - pops in with scale */}
      {scammer.photoUrl ? (
        <Image
          src={scammer.photoUrl}
          alt={scammer.name}
          width={100}
          height={100}
          className="h-24 w-24 rounded-full border-4 border-primary/10 object-cover animate-scale-in hover-lift"
        />
      ) : (
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary animate-scale-in animate-pulse-glow">
          {scammer.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
        </div>
      )}

      <div>
        <div className="mb-1 flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold text-primary md:text-4xl animate-fade-in-up delay-150">
            {scammer.name}
          </h1>
          <div className="animate-scale-in delay-400">
            <Badge count={scammer.numberOfReports} />
          </div>
        </div>
        {scammer.nickname && (
          <p className="text-lg text-gray-500 animate-fade-in-up delay-300">
            aka &ldquo;{scammer.nickname}&rdquo;
          </p>
        )}
        {scammer.country && (
          <p className="mt-1 text-sm font-medium uppercase tracking-wider text-gray-400 animate-fade-in-up delay-400">
            {scammer.country}
          </p>
        )}
      </div>
    </div>
  );
}
