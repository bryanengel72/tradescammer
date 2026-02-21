import Link from "next/link";
import { Search, AlertTriangle } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative bg-primary text-white overflow-hidden">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0 animate-shimmer"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,0.15) 35px, rgba(255,255,255,0.15) 70px)",
          }}
        />
      </div>

      <div className="container-narrow relative py-20 md:py-28 lg:py-36">
        {/* Badge */}
        <div className="flex items-center gap-2 mb-6 text-accent-light animate-fade-in-up">
          <AlertTriangle size={20} className="animate-float" />
          <span className="text-sm font-bold uppercase tracking-wider">
            Trade Fraud Prevention
          </span>
        </div>

        {/* Heading */}
        <h1 className="mb-6 max-w-3xl text-4xl font-bold leading-tight md:text-5xl lg:text-6xl animate-fade-in-up delay-150">
          Exposing Fraud in International Trade
        </h1>

        {/* Description */}
        <p className="mb-10 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl animate-fade-in-up delay-300">
          TradeScam is a public database of known scammers operating in the
          global import/export trade industry. Our mission is to protect
          businesses and individuals from fraudulent actors by providing
          transparent, searchable records compiled from verified reports.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col gap-4 sm:flex-row animate-fade-in-up delay-500">
          <Link
            href="/database"
            className="hover-lift inline-flex items-center justify-center gap-2 rounded bg-white px-8 py-3.5 text-center font-bold text-primary"
          >
            <Search size={18} />
            Search the Database
          </Link>
          <Link
            href="/report"
            className="hover-lift inline-flex items-center justify-center gap-2 rounded border-2 border-white px-8 py-3.5 text-center font-bold text-white hover:bg-white/10"
          >
            Report a Scammer
          </Link>
        </div>
      </div>
    </section>
  );
}
