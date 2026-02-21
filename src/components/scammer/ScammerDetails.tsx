import { Scammer } from "@/lib/types";
import { Phone, Mail, MapPin, Globe, Building2, FileText } from "lucide-react";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

interface Props {
  scammer: Scammer;
}

export default function ScammerDetails({ scammer }: Props) {
  const fields = [
    { icon: Building2, label: "Company", value: scammer.company },
    { icon: Phone, label: "Phone", value: scammer.phone },
    { icon: Mail, label: "Email", value: scammer.email },
    { icon: MapPin, label: "Address", value: scammer.address },
    { icon: Globe, label: "Country", value: scammer.country },
  ].filter((f) => f.value);

  return (
    <div className="space-y-6">
      {/* Detail fields */}
      <AnimateOnScroll>
        <div className="rounded-lg border border-gray-200 bg-white">
          <div className="border-b border-gray-200 px-6 py-4">
            <h2 className="text-lg font-bold text-primary">Details</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {fields.map((field, index) => (
              <div
                key={field.label}
                className="flex items-start gap-3 px-6 py-4 animate-fade-in-up"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <field.icon size={16} className="mt-0.5 shrink-0 text-primary/50" />
                <div>
                  <div className="text-xs font-medium uppercase tracking-wider text-gray-400">
                    {field.label}
                  </div>
                  <div className="mt-0.5 text-sm text-gray-900">{field.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimateOnScroll>

      {/* Description */}
      {scammer.description && (
        <AnimateOnScroll delay={200}>
          <div className="rounded-lg border border-gray-200 bg-white">
            <div className="border-b border-gray-200 px-6 py-4">
              <h2 className="flex items-center gap-2 text-lg font-bold text-primary">
                <FileText size={18} />
                Description
              </h2>
            </div>
            <div className="px-6 py-4">
              <p className="text-sm leading-relaxed text-gray-700">
                {scammer.description}
              </p>
            </div>
          </div>
        </AnimateOnScroll>
      )}
    </div>
  );
}
