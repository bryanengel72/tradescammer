import { Scammer } from "@/lib/types";
import Link from "next/link";
import { Building2, User, Link2 } from "lucide-react";

interface Props {
  scammer: Scammer;
  relatedScammers: Scammer[];
}

export default function ConnectionGraph({ scammer, relatedScammers }: Props) {
  if (!scammer.company && relatedScammers.length === 0) {
    return null;
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-white animate-slide-in-right delay-200">
      <div className="border-b border-gray-200 px-6 py-4">
        <h2 className="flex items-center gap-2 text-lg font-bold text-primary">
          <Link2 size={18} />
          Connections
        </h2>
      </div>
      <div className="px-6 py-6">
        <div className="flex flex-col items-center">
          {/* Central person node — pulses gently */}
          <div className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-bold text-white animate-scale-in animate-pulse-glow">
            <User size={14} />
            {scammer.name}
          </div>

          {scammer.company && (
            <>
              {/* Connector line — grows downward */}
              <div className="h-8 w-px bg-gray-300 animate-grow-line delay-300" />

              {/* Company node */}
              <div className="flex items-center gap-2 rounded border-2 border-primary bg-primary/5 px-4 py-2 text-sm font-medium text-primary animate-scale-in delay-500">
                <Building2 size={14} />
                {scammer.company}
              </div>
            </>
          )}

          {relatedScammers.length > 0 && (
            <>
              <div className="h-6 w-px bg-gray-300 animate-grow-line delay-600" />
              <div className="mb-3 text-xs font-medium uppercase tracking-wider text-gray-400 animate-fade-in delay-600">
                Also associated
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {relatedScammers.map((rs, index) => (
                  <Link
                    key={rs.id}
                    href={`/scammer/${rs.id}`}
                    className="flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent transition-all hover:bg-accent/20 hover:scale-105 animate-fade-in-up"
                    style={{ animationDelay: `${700 + index * 80}ms` }}
                  >
                    <User size={12} />
                    {rs.name}
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
