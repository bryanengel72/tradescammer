import Link from "next/link";
import { Search, ShieldAlert, Scale, HandshakeIcon } from "lucide-react";

export default function CallToAction() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-narrow">
        <h2 className="mb-4 text-center text-3xl font-bold text-primary md:text-4xl">
          Protect Your Business
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-gray-600">
          Whether you&apos;re looking to verify a trading partner or report fraudulent
          activity, TradeScam provides the tools you need.
        </p>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/database"
            className="group rounded-lg border border-gray-200 p-6 transition-all hover:border-primary hover:shadow-lg"
          >
            <Search
              size={32}
              className="mb-4 text-primary/60 group-hover:text-primary transition-colors"
            />
            <h3 className="mb-2 text-lg font-bold text-primary">
              Search Database
            </h3>
            <p className="text-sm text-gray-600">
              Search our comprehensive database of known trade scammers by name,
              company, or country.
            </p>
          </Link>
          <Link
            href="/report"
            className="group rounded-lg border border-gray-200 p-6 transition-all hover:border-primary hover:shadow-lg"
          >
            <ShieldAlert
              size={32}
              className="mb-4 text-primary/60 group-hover:text-primary transition-colors"
            />
            <h3 className="mb-2 text-lg font-bold text-primary">
              Report a Scammer
            </h3>
            <p className="text-sm text-gray-600">
              Submit a confidential report about a scammer to help protect
              others in the trade community.
            </p>
          </Link>
          <div className="rounded-lg border border-gray-200 p-6">
            <Scale
              size={32}
              className="mb-4 text-primary/60"
            />
            <h3 className="mb-2 text-lg font-bold text-primary">
              Verified Data
            </h3>
            <p className="text-sm text-gray-600">
              All entries are compiled from multiple verified reports and
              cross-referenced with public records.
            </p>
          </div>
          <div className="rounded-lg border border-gray-200 p-6">
            <HandshakeIcon
              size={32}
              className="mb-4 text-primary/60"
            />
            <h3 className="mb-2 text-lg font-bold text-primary">
              Law Enforcement
            </h3>
            <p className="text-sm text-gray-600">
              We cooperate with law enforcement agencies and trade organizations
              to combat fraud globally.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
