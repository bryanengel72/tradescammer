"use client";

import { useState, FormEvent } from "react";
import { CheckCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorKey, setErrorKey] = useState(0);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, type: "contact" }),
      });
      if (!res.ok) throw new Error("Failed to submit");
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorKey((k) => k + 1);
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 p-8 text-center animate-scale-in">
        <CheckCircle size={40} className="mx-auto mb-3 text-green-600" />
        <div className="mb-2 text-lg font-bold text-green-800">Message Sent</div>
        <p className="text-sm text-green-700">
          Thank you for contacting us. We will get back to you as soon as possible.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input name="name" label="Your Name" required />
      <Input name="email" label="Your Email" type="email" required />
      <Input name="subject" label="Subject" required />
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">Message *</label>
        <textarea
          name="message"
          rows={5}
          required
          placeholder="Your message..."
          className="w-full rounded border border-gray-300 px-3 py-2 text-sm transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>
      <Button type="submit" variant="outline" loading={status === "loading"}>
        Send Message
      </Button>
      {status === "error" && (
        <p key={errorKey} className="text-sm text-red-600 animate-shake">
          Something went wrong. Please try again later.
        </p>
      )}
    </form>
  );
}
