"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import type { AdmissionEnquiry, EnquiryErrors } from "@/types/content";

const courseOptions = [
  "BCA — Bachelor of Computer Application",
  "B.Sc. (ECS) — Entire Computer Science",
  "M.Sc. (Computer Science)",
  "Not sure yet — please guide me",
];

const emptyForm: AdmissionEnquiry = {
  fullName: "",
  email: "",
  phone: "",
  courseInterest: "",
  message: "",
};

function validate(values: AdmissionEnquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address, for example name@example.com.";
  }

  const digits = values.phone.replace(/[^\d]/g, "");
  if (!/^(\+?91)?[6-9]\d{9}$/.test(digits)) {
    errors.phone = "Enter a 10-digit Indian mobile number.";
  }

  if (!values.courseInterest) {
    errors.courseInterest = "Choose the programme you are interested in.";
  }

  if (values.message.trim().length > 0 && values.message.trim().length < 10) {
    errors.message = "Add a little more detail, or leave this field empty.";
  }

  return errors;
}

export function EnquiryForm() {
  const [values, setValues] = useState<AdmissionEnquiry>(emptyForm);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  function update<K extends keyof AdmissionEnquiry>(key: K, value: AdmissionEnquiry[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstKey = Object.keys(nextErrors)[0];
      document.getElementById(`enquiry-${firstKey}`)?.focus();
      return;
    }

    setStatus("submitting");
    // Demo phase: no network request. This simulates the pending state that
    // will call the admissions API once the backend phase begins.
    window.setTimeout(() => setStatus("success"), 750);
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-pine/25 bg-white p-8 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-pine/10 text-pine">
          <CheckCircle2 aria-hidden="true" className="h-6 w-6" />
        </span>
        <h3 className="mt-4 font-serif text-2xl text-ink">Enquiry captured — demo only</h3>
        <p className="mx-auto mt-2 max-w-[42ch] text-[13.5px] leading-relaxed text-ink-soft">
          Your entry passed validation, but nothing was sent or stored because this demo has no backend.
          In the production build this form will reach the admission office inbox.
        </p>
        <button
          type="button"
          onClick={() => {
            setValues(emptyForm);
            setStatus("idle");
          }}
          className="mt-6 rounded-full border border-line px-5 py-2.5 text-[12.5px] font-medium text-ink hover:bg-cream-2"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  const fieldClass = (hasError?: string) =>
    `h-11 w-full rounded-xl border bg-white px-3.5 text-[13.5px] text-ink outline-none transition-colors placeholder:text-ink-soft/60 ${
      hasError ? "border-red-500/70 focus:border-red-500" : "border-line focus:border-pine/50"
    }`;

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-line bg-[#fcfaf3] p-6 sm:p-7">
      <div className="rounded-xl border border-gold/60 bg-gold/15 px-4 py-3 text-[12px] leading-relaxed text-ink/80">
        <strong className="font-semibold">Demo form.</strong> Validation runs in your browser only — no
        data leaves this page. Backend submission arrives in the next phase.
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="enquiry-fullName" className="mb-1.5 block text-[12px] font-medium text-ink">
            Full name <span className="text-ink-soft">*</span>
          </label>
          <input
            id="enquiry-fullName"
            name="fullName"
            value={values.fullName}
            onChange={(event) => update("fullName", event.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "enquiry-fullName-error" : undefined}
            className={fieldClass(errors.fullName)}
            placeholder="Your name as per school records"
            autoComplete="name"
          />
          {errors.fullName ? (
            <p id="enquiry-fullName-error" className="mt-1.5 flex items-center gap-1.5 text-[11.5px] text-red-700">
              <AlertCircle aria-hidden="true" className="h-3.5 w-3.5" /> {errors.fullName}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="enquiry-email" className="mb-1.5 block text-[12px] font-medium text-ink">
            Email <span className="text-ink-soft">*</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "enquiry-email-error" : undefined}
            className={fieldClass(errors.email)}
            placeholder="name@example.com"
            autoComplete="email"
          />
          {errors.email ? (
            <p id="enquiry-email-error" className="mt-1.5 flex items-center gap-1.5 text-[11.5px] text-red-700">
              <AlertCircle aria-hidden="true" className="h-3.5 w-3.5" /> {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="enquiry-phone" className="mb-1.5 block text-[12px] font-medium text-ink">
            Mobile number <span className="text-ink-soft">*</span>
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "enquiry-phone-error" : undefined}
            className={fieldClass(errors.phone)}
            placeholder="10-digit mobile number"
            autoComplete="tel-national"
          />
          {errors.phone ? (
            <p id="enquiry-phone-error" className="mt-1.5 flex items-center gap-1.5 text-[11.5px] text-red-700">
              <AlertCircle aria-hidden="true" className="h-3.5 w-3.5" /> {errors.phone}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enquiry-courseInterest" className="mb-1.5 block text-[12px] font-medium text-ink">
            Programme of interest <span className="text-ink-soft">*</span>
          </label>
          <select
            id="enquiry-courseInterest"
            name="courseInterest"
            value={values.courseInterest}
            onChange={(event) => update("courseInterest", event.target.value)}
            aria-invalid={Boolean(errors.courseInterest)}
            aria-describedby={errors.courseInterest ? "enquiry-courseInterest-error" : undefined}
            className={fieldClass(errors.courseInterest)}
          >
            <option value="">Select a programme</option>
            {courseOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.courseInterest ? (
            <p id="enquiry-courseInterest-error" className="mt-1.5 flex items-center gap-1.5 text-[11.5px] text-red-700">
              <AlertCircle aria-hidden="true" className="h-3.5 w-3.5" /> {errors.courseInterest}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enquiry-message" className="mb-1.5 block text-[12px] font-medium text-ink">
            Your question <span className="text-ink-soft">(optional)</span>
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            rows={4}
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "enquiry-message-error" : undefined}
            className={`w-full rounded-xl border bg-white px-3.5 py-3 text-[13.5px] text-ink outline-none transition-colors placeholder:text-ink-soft/60 ${
              errors.message ? "border-red-500/70" : "border-line focus:border-pine/50"
            }`}
            placeholder="Ask about eligibility, hostel, scholarships or the admission timeline."
          />
          {errors.message ? (
            <p id="enquiry-message-error" className="mt-1.5 flex items-center gap-1.5 text-[11.5px] text-red-700">
              <AlertCircle aria-hidden="true" className="h-3.5 w-3.5" /> {errors.message}
            </p>
          ) : null}
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-deep px-6 py-3.5 text-[13.5px] font-medium text-cream transition-colors hover:bg-pine disabled:opacity-70 sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
            Checking your details…
          </>
        ) : (
          <>
            <Send aria-hidden="true" className="h-4 w-4" />
            Send enquiry
          </>
        )}
      </button>

      <p className="mt-3 text-[11.5px] leading-relaxed text-ink-soft">
        Prefer to speak to someone? Call the college office on{" "}
        <a href="tel:+912185223225" className="link-quiet">
          02185-223225
        </a>{" "}
        during working hours.
      </p>
    </form>
  );
}
