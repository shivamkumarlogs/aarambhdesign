"use client";

import { useState } from "react";
import Button from "@/components/Button";

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  location: "",
  projectType: "",
  scope: "",
  timeline: "",
  budget: "",
  message: "",
};

const FIELD_CLASS =
  "w-full bg-brand-surface border border-brand-border px-4 py-3 text-sm text-brand-text placeholder:text-brand-muted/60 focus:outline-none focus:border-brand-primary transition-colors";

const LABEL_CLASS =
  "block font-slab text-[11px] uppercase tracking-[0.18em] text-brand-muted mb-2";

/**
 * Qualified project inquiry form with client-side validation
 * and confirmation state. Ready to connect to /api/inquire in Phase 4.
 */
export default function InquiryForm({ options }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.location.trim()) {
      nextErrors.location = "Please share your project city or neighbourhood.";
    }
    if (!form.projectType) {
      nextErrors.projectType = "Please select a project type.";
    }
    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    // Simulated submission for Phase 3; replaced with API route in Phase 4
    await new Promise((resolve) => setTimeout(resolve, 400));
    setSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-brand-card border border-brand-border p-8 sm:p-12 space-y-5">
        <p className="font-slab text-[11px] uppercase tracking-[0.22em] text-brand-accent">
          Inquiry Received
        </p>
        <h2 className="font-display text-2xl sm:text-3xl text-brand-text">
          Thank you, {form.name}.
        </h2>
        <p className="text-sm leading-relaxed text-brand-muted max-w-lg">
          We have received your project details for{" "}
          <span className="text-brand-text font-medium">{form.location}</span>.
          Our studio reviews all new commissions personally and will respond
          within 2 business days.
        </p>
        <div className="pt-2">
          <Button
            variant="outline"
            onClick={() => {
              setForm(INITIAL_FORM);
              setSubmitted(false);
            }}
          >
            Submit Another Inquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className={LABEL_CLASS}>
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Ananya Sharma"
            className={FIELD_CLASS}
          />
          {errors.name ? (
            <p className="mt-1.5 text-xs text-red-700">{errors.name}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className={LABEL_CLASS}>
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="ananya@example.com"
            className={FIELD_CLASS}
          />
          {errors.email ? (
            <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="phone" className={LABEL_CLASS}>
            Phone / WhatsApp
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 98100 00000"
            className={FIELD_CLASS}
          />
        </div>

        <div>
          <label htmlFor="location" className={LABEL_CLASS}>
            Project Location *
          </label>
          <input
            id="location"
            name="location"
            type="text"
            value={form.location}
            onChange={handleChange}
            placeholder="e.g. Vasant Vihar, Gurugram"
            className={FIELD_CLASS}
          />
          {errors.location ? (
            <p className="mt-1.5 text-xs text-red-700">{errors.location}</p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="projectType" className={LABEL_CLASS}>
            Project Type *
          </label>
          <select
            id="projectType"
            name="projectType"
            value={form.projectType}
            onChange={handleChange}
            className={FIELD_CLASS}
          >
            <option value="">Select type</option>
            {options.projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.projectType ? (
            <p className="mt-1.5 text-xs text-red-700">{errors.projectType}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="scope" className={LABEL_CLASS}>
            Scope of Work
          </label>
          <select
            id="scope"
            name="scope"
            value={form.scope}
            onChange={handleChange}
            className={FIELD_CLASS}
          >
            <option value="">Select scope</option>
            {options.scopes.map((scope) => (
              <option key={scope} value={scope}>
                {scope}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className={LABEL_CLASS}>
          Project Notes
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us about your property size (sq. ft.), current stage, and what you are looking to create."
          className={FIELD_CLASS}
        />
      </div>

      <div className="pt-2">
        <Button type="submit" variant="primary" disabled={submitting}>
          {submitting ? "Sending Inquiry..." : "Submit Inquiry"}
        </Button>
      </div>
    </form>
  );
}
