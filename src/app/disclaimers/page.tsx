import { Scale, ShieldCheck, Handshake, Database } from "lucide-react";

export const metadata = {
  title: "Disclaimers",
  description:
    "Methodology, legal disclaimers, and law enforcement cooperation information for TradeScam.",
};

export default function DisclaimersPage() {
  return (
    <div className="container-narrow py-12">
      <h1 className="mb-2 text-3xl font-bold text-primary md:text-4xl">
        Disclaimers &amp; Methodology
      </h1>
      <p className="mb-12 max-w-2xl text-gray-600">
        Transparency is at the core of our mission. Below you will find
        information about how we collect and verify data, our legal disclaimers,
        and how we cooperate with law enforcement agencies.
      </p>

      <div className="space-y-10">
        {/* Methodology */}
        <section className="rounded-lg border border-gray-200 bg-white">
          <div className="flex items-center gap-3 border-b border-gray-200 px-6 py-4">
            <Database size={20} className="text-primary" />
            <h2 className="text-xl font-bold text-primary">Methodology</h2>
          </div>
          <div className="space-y-4 px-6 py-6 text-sm leading-relaxed text-gray-700">
            <p>
              TradeScam compiles information from multiple sources to document
              known scammers in the international import/export trade industry.
              Our data collection methodology includes:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>User Reports:</strong> Confidential reports submitted
                through our platform by businesses and individuals who have
                been victims of trade fraud.
              </li>
              <li>
                <strong>Public Records:</strong> Information from court
                filings, government watchlists, and trade advisory databases.
              </li>
              <li>
                <strong>Industry Partnerships:</strong> Data shared by trade
                associations, chambers of commerce, and industry groups.
              </li>
              <li>
                <strong>Cross-Referencing:</strong> All entries are
                cross-referenced against multiple sources before being added to
                the database. A minimum of two independent reports is typically
                required.
              </li>
            </ul>
            <p>
              Each entry in our database represents an individual or entity that
              has been the subject of multiple credible reports of fraudulent
              activity in international trade. The number of reports displayed
              reflects the total count of separate, verified complaints received.
            </p>
          </div>
        </section>

        {/* Legal Disclaimers */}
        <section className="rounded-lg border border-gray-200 bg-white">
          <div className="flex items-center gap-3 border-b border-gray-200 px-6 py-4">
            <Scale size={20} className="text-primary" />
            <h2 className="text-xl font-bold text-primary">
              Legal Disclaimers
            </h2>
          </div>
          <div className="space-y-4 px-6 py-6 text-sm leading-relaxed text-gray-700">
            <p>
              The information provided on TradeScam is for informational
              purposes only and should not be considered legal advice. While we
              make every effort to ensure the accuracy and reliability of the
              data presented, we do not guarantee that all information is
              complete, current, or error-free.
            </p>
            <p>
              <strong>No Guarantee of Accuracy:</strong> Despite our
              verification processes, information in the database may contain
              inaccuracies. Users should conduct their own due diligence before
              making business decisions based on this data.
            </p>
            <p>
              <strong>Not a Substitute for Due Diligence:</strong> This database
              is intended to supplement, not replace, standard business
              verification practices. The absence of an individual or company
              from this database does not constitute endorsement or verification
              of their legitimacy.
            </p>
            <p>
              <strong>Dispute Resolution:</strong> If you believe that
              information in our database is inaccurate or unfairly represents
              you or your business, please contact us through our general
              inquiries form. We will investigate all disputes promptly and make
              corrections where warranted.
            </p>
          </div>
        </section>

        {/* Law Enforcement */}
        <section className="rounded-lg border border-gray-200 bg-white">
          <div className="flex items-center gap-3 border-b border-gray-200 px-6 py-4">
            <Handshake size={20} className="text-primary" />
            <h2 className="text-xl font-bold text-primary">
              Cooperation with Law Enforcement
            </h2>
          </div>
          <div className="space-y-4 px-6 py-6 text-sm leading-relaxed text-gray-700">
            <p>
              TradeScam cooperates fully with law enforcement agencies and
              regulatory bodies in their efforts to combat trade fraud. Our
              cooperation includes:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                Providing aggregated and anonymized data to support
                investigations into trade fraud networks.
              </li>
              <li>
                Responding to lawful requests for information from authorized
                agencies, subject to applicable privacy laws and regulations.
              </li>
              <li>
                Referring cases involving significant financial losses or
                organized criminal activity to appropriate authorities.
              </li>
              <li>
                Participating in industry working groups focused on trade fraud
                prevention and detection.
              </li>
            </ul>
            <p>
              The confidentiality of report submitters is maintained at all
              times. We do not disclose the identities of individuals who submit
              reports unless required by law or with their explicit consent.
            </p>
          </div>
        </section>

        {/* Data Protection */}
        <section className="rounded-lg border border-gray-200 bg-white">
          <div className="flex items-center gap-3 border-b border-gray-200 px-6 py-4">
            <ShieldCheck size={20} className="text-primary" />
            <h2 className="text-xl font-bold text-primary">Data Protection</h2>
          </div>
          <div className="space-y-4 px-6 py-6 text-sm leading-relaxed text-gray-700">
            <p>
              We take data protection seriously and handle all personal
              information in accordance with applicable privacy regulations.
              Personal data submitted through our report forms is used solely
              for the purposes of verifying and documenting trade fraud.
            </p>
            <p>
              If you have questions about how we handle your data, please
              contact us through our general inquiries form.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
