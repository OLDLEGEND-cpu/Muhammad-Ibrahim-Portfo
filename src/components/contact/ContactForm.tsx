"use client";

import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { useState } from "react";
import { PrimaryButton } from "@/components/ui/Buttons";
import { inquirySchema } from "@/lib/validations/schemas";

const PROJECT_TYPES = [
  "Catalogue Website",
  "Online Store",
  "Custom Website / Web App",
  "Website Development",
  "E-commerce Store",
  "Business Website",
  "Landing Page",
  "Custom Web Application",
  "UI/UX Implementation",
  "Other",
];

const BUDGET_RANGES = [
  "Prefer not to say",
  "Under $1,000",
  "$1,000 – $3,000",
  "$3,000 – $7,500",
  "$7,500+",
];

export function ContactForm({ initialService }: { initialService?: string }) {
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState(
    initialService ? `Inquiry: ${initialService}` : ""
  );
  const [projectType, setProjectType] = useState(initialService || "");
  const [budgetRange, setBudgetRange] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot

  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFieldErrors({});
    setFeedback("");

    const payload = {
      sender_name: senderName,
      sender_email: senderEmail,
      subject,
      project_type: projectType || null,
      budget_range: budgetRange || null,
      message,
      website,
    };

    const clientCheck = inquirySchema.safeParse(payload);
    if (!clientCheck.success) {
      setFieldErrors(clientCheck.error.flatten().fieldErrors);
      setStatus("error");
      setFeedback("Please review the highlighted fields below.");
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as {
        ok: boolean;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string[]>;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setStatus("error");
        setFeedback(
          data.error || "Unable to send your message. Please try again."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message || "Thank you! Your inquiry has been received."
      );
      setSenderName("");
      setSenderEmail("");
      setSubject("");
      setProjectType("");
      setBudgetRange("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error occurred. Please check your connection and try again.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-[#C9D2B8]/80 bg-[#FFFFFF] p-6 shadow-[0_20px_50px_-24px_rgba(52,59,47,0.16)] sm:p-9"
    >
      {/* Honeypot field hidden from human users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="sender_name"
            className="block text-xs font-semibold tracking-wider text-[#343B2F] uppercase"
          >
            Full Name <span className="text-[#92775F]">*</span>
          </label>
          <input
            id="sender_name"
            name="sender_name"
            type="text"
            required
            value={senderName}
            onChange={(e) => setSenderName(e.target.value)}
            placeholder="Your name"
            className="mt-2 w-full rounded-xl border border-[#C9D2B8] bg-[#FBF8F1] px-4 py-3 text-sm text-[#292B27] placeholder:text-[#77786F]/70 focus:border-[#465441] focus:bg-[#FFFFFF] focus:outline-none"
          />
          {fieldErrors.sender_name?.[0] && (
            <p className="mt-1.5 text-xs font-medium text-red-700">
              {fieldErrors.sender_name[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="sender_email"
            className="block text-xs font-semibold tracking-wider text-[#343B2F] uppercase"
          >
            Reply Email <span className="text-[#92775F]">*</span>
          </label>
          <input
            id="sender_email"
            name="sender_email"
            type="email"
            required
            value={senderEmail}
            onChange={(e) => setSenderEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-2 w-full rounded-xl border border-[#C9D2B8] bg-[#FBF8F1] px-4 py-3 text-sm text-[#292B27] placeholder:text-[#77786F]/70 focus:border-[#465441] focus:bg-[#FFFFFF] focus:outline-none"
          />
          {fieldErrors.sender_email?.[0] && (
            <p className="mt-1.5 text-xs font-medium text-red-700">
              {fieldErrors.sender_email[0]}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="subject"
          className="block text-xs font-semibold tracking-wider text-[#343B2F] uppercase"
        >
          Subject <span className="text-[#92775F]">*</span>
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="e.g. New e-commerce website for our studio"
          className="mt-2 w-full rounded-xl border border-[#C9D2B8] bg-[#FBF8F1] px-4 py-3 text-sm text-[#292B27] placeholder:text-[#77786F]/70 focus:border-[#465441] focus:bg-[#FFFFFF] focus:outline-none"
        />
        {fieldErrors.subject?.[0] && (
          <p className="mt-1.5 text-xs font-medium text-red-700">
            {fieldErrors.subject[0]}
          </p>
        )}
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="project_type"
            className="block text-xs font-semibold tracking-wider text-[#343B2F] uppercase"
          >
            Project Type (Optional)
          </label>
          <select
            id="project_type"
            name="project_type"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="mt-2 w-full rounded-xl border border-[#C9D2B8] bg-[#FBF8F1] px-4 py-3 text-sm text-[#292B27] focus:border-[#465441] focus:bg-[#FFFFFF] focus:outline-none"
          >
            <option value="">Select a project type</option>
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="budget_range"
            className="block text-xs font-semibold tracking-wider text-[#343B2F] uppercase"
          >
            Estimated Budget (Optional)
          </label>
          <select
            id="budget_range"
            name="budget_range"
            value={budgetRange}
            onChange={(e) => setBudgetRange(e.target.value)}
            className="mt-2 w-full rounded-xl border border-[#C9D2B8] bg-[#FBF8F1] px-4 py-3 text-sm text-[#292B27] focus:border-[#465441] focus:bg-[#FFFFFF] focus:outline-none"
          >
            <option value="">Select budget range</option>
            {BUDGET_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="message"
          className="block text-xs font-semibold tracking-wider text-[#343B2F] uppercase"
        >
          Project Details <span className="text-[#92775F]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about your business, goals, timeline, and what you'd like to build..."
          className="mt-2 w-full rounded-xl border border-[#C9D2B8] bg-[#FBF8F1] px-4 py-3 text-sm text-[#292B27] placeholder:text-[#77786F]/70 focus:border-[#465441] focus:bg-[#FFFFFF] focus:outline-none"
        />
        {fieldErrors.message?.[0] && (
          <p className="mt-1.5 text-xs font-medium text-red-700">
            {fieldErrors.message[0]}
          </p>
        )}
      </div>

      {/* Feedback Banner */}
      {status === "success" && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-2xl border border-[#465441]/30 bg-[#C9D2B8]/30 p-4 text-sm text-[#343B2F]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#465441]" />
          <p>{feedback}</p>
        </div>
      )}

      {status === "error" && feedback && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-2xl border border-[#92775F]/40 bg-[#FBF8F1] p-4 text-sm text-[#343B2F]"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#92775F]" />
          <p>{feedback}</p>
        </div>
      )}

      <div className="mt-7">
        <PrimaryButton
          type="submit"
          disabled={status === "loading"}
          className="w-full py-4 text-base sm:w-auto sm:px-8"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending Inquiry...
            </>
          ) : (
            <>
              Send Inquiry
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </PrimaryButton>
      </div>
    </form>
  );
}
