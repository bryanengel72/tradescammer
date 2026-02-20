"use client";

import { useState, FormEvent } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function ReportForm() {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, type: "report" }),
      });

      if (!res.ok) throw new Error("Failed to submit");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 p-8 text-center">
        <div className="mb-2 text-lg font-bold text-green-800">
          Report Submitted
        </div>
        <p className="text-sm text-green-700">
          Thank you for your report. Your submission has been received and will
          be reviewed confidentially. If you provided an email, we may follow up
          for additional details.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input name="scammerName" label="Scammer's Full Name" required />
      <Input name="scammerCompany" label="Company Name" />
      <Input name="scammerCountry" label="Country" />
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Description of Scam *
        </label>
        <textarea
          name="description"
          rows={5}
          required
          placeholder="Describe what happened, including dates, amounts, and methods used..."
          className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Evidence
        </label>
        <textarea
          name="evidence"
          rows={3}
          placeholder="Links to documents, screenshots, communication records, etc."
          className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>
      <Input
        name="reporterEmail"
        label="Your Email (optional, for follow-up)"
        type="email"
      />
      <Button type="submit" loading={status === "loading"}>
        Submit Confidential Report
      </Button>
      {status === "error" && (
        <p className="text-sm text-red-600">
          Something went wrong. Please try again later.
        </p>
      )}
    </form>
  );
}
