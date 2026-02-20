import Link from "next/link";
import { Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-white/80">
      <div className="container-narrow py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center gap-2 text-lg font-bold text-white">
              <Shield size={20} />
              TradeScam
            </div>
            <p className="text-sm leading-relaxed">
              A public database documenting known scammers in the international
              import/export trade business. Protecting businesses worldwide.
            </p>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-bold text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/database" className="hover:text-white transition-colors">
                  Browse Database
                </Link>
              </li>
              <li>
                <Link href="/report" className="hover:text-white transition-colors">
                  Report a Scammer
                </Link>
              </li>
              <li>
                <Link href="/disclaimers" className="hover:text-white transition-colors">
                  Disclaimers
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-bold text-white">Legal</h3>
            <p className="text-sm leading-relaxed">
              All information is collected from public reports and verified
              sources. See our{" "}
              <Link
                href="/disclaimers"
                className="underline hover:text-white transition-colors"
              >
                disclaimers page
              </Link>{" "}
              for full methodology and legal information.
            </p>
          </div>
        </div>
        <div className="mt-8 border-t border-white/20 pt-8 text-center text-xs">
          &copy; {new Date().getFullYear()} TradeScam. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
