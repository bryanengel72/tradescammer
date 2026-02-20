import ReportForm from "@/components/report/ReportForm";
import ContactForm from "@/components/report/ContactForm";
import { ShieldAlert, Mail } from "lucide-react";

export const metadata = {
  title: "Report a Scammer",
  description:
    "Submit a confidential report about a scammer in the import/export trade industry, or contact us with general inquiries.",
};

export default function ReportPage() {
  return (
    <div className="container-narrow py-12">
      <h1 className="mb-2 text-3xl font-bold text-primary md:text-4xl">
        Report a Scammer
      </h1>
      <p className="mb-12 max-w-2xl text-gray-600">
        Help protect the trade community. Submit a confidential report about a
        known scammer, or contact us with general inquiries. All reports are
        reviewed and verified before being added to the database.
      </p>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div>
          <div className="mb-6 flex items-center gap-2">
            <ShieldAlert size={24} className="text-accent" />
            <h2 className="text-2xl font-bold text-primary">
              Submit a Report
            </h2>
          </div>
          <p className="mb-6 text-sm text-gray-500">
            All reports are confidential. Your identity will never be shared
            with the reported party.
          </p>
          <ReportForm />
        </div>
        <div>
          <div className="mb-6 flex items-center gap-2">
            <Mail size={24} className="text-primary" />
            <h2 className="text-2xl font-bold text-primary">
              General Inquiries
            </h2>
          </div>
          <p className="mb-6 text-sm text-gray-500">
            Questions about the database, methodology, or partnership
            opportunities? Reach out to us.
          </p>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
