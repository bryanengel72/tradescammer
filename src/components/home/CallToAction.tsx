import Link from "next/link";
import { Search, ShieldAlert, Scale, HandshakeIcon } from "lucide-react";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const cards = [
  {
    href: "/database",
    icon: Search,
    title: "Search Database",
    description: "Search our comprehensive database of known trade scammers by name, company, or country.",
    isLink: true,
  },
  {
    href: "/report",
    icon: ShieldAlert,
    title: "Report a Scammer",
    description: "Submit a confidential report about a scammer to help protect others in the trade community.",
    isLink: true,
  },
  {
    href: "",
    icon: Scale,
    title: "Verified Data",
    description: "All entries are compiled from multiple verified reports and cross-referenced with public records.",
    isLink: false,
  },
  {
    href: "",
    icon: HandshakeIcon,
    title: "Law Enforcement",
    description: "We cooperate with law enforcement agencies and trade organizations to combat fraud globally.",
    isLink: false,
  },
];

export default function CallToAction() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-narrow">
        <AnimateOnScroll>
          <h2 className="mb-4 text-center text-3xl font-bold text-primary md:text-4xl">
            Protect Your Business
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-gray-600">
            Whether you&apos;re looking to verify a trading partner or report fraudulent
            activity, TradeScam provides the tools you need.
          </p>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => {
            const inner = (
              <>
                <card.icon
                  size={32}
                  className="mb-4 text-primary/60 transition-all duration-300 group-hover:text-primary group-hover:scale-110"
                />
                <h3 className="mb-2 text-lg font-bold text-primary">{card.title}</h3>
                <p className="text-sm text-gray-600">{card.description}</p>
              </>
            );

            return (
              <AnimateOnScroll key={card.title} delay={index * 100}>
                {card.isLink ? (
                  <Link
                    href={card.href}
                    className="group block h-full rounded-lg border border-gray-200 p-6 hover-lift hover-glow"
                  >
                    {inner}
                  </Link>
                ) : (
                  <div className="group h-full rounded-lg border border-gray-200 p-6 hover-lift hover-glow">
                    {inner}
                  </div>
                )}
              </AnimateOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
