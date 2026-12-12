"use client";

import { useState, type FormEvent } from "react";
import { CheckIcon } from "@/components/ui/icons";

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "submitting" | "success">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!valid) {
      setStatus("error");
      return;
    }
    setStatus("submitting");
    try {
      const encoded = new URLSearchParams({
        "form-name": "newsletter",
        email: trimmed,
      });
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encoded.toString(),
      });
    } catch {
      // Static local preview fallback
    }
    setStatus("success");
  }

  if (status === "success") {
    return (
      <div className="flex items-start gap-3 border border-[var(--color-line)] bg-[var(--color-mist)] p-4" role="status">
        <CheckIcon className="mt-0.5 shrink-0 text-[var(--color-ink)]" />
        <div>
          <p className="text-sm font-medium text-[var(--color-ink)]">You are on the list.</p>
          <p className="mt-1 text-xs leading-5 text-[var(--color-graphite)]">Thanks for joining.</p>
        </div>
      </div>
    );
  }

  return (
    <form
      name="newsletter"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={submit}
      noValidate
      className={compact ? "" : "mt-4"}
    >
      <input type="hidden" name="form-name" value="newsletter" />
      <p className="hidden">
        <label>
          Don&apos;t fill this out: <input name="bot-field" />
        </label>
      </p>
      <label htmlFor={compact ? "footer-email-compact" : "footer-email"} className="sr-only">
        Email address
      </label>
      <div className="flex border-b border-[var(--color-ink)] pb-2">
        <input
          id={compact ? "footer-email-compact" : "footer-email"}
          name="email"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status === "error") setStatus("idle");
          }}
          placeholder="Email Address"
          autoComplete="email"
          aria-invalid={status === "error"}
          aria-describedby={status === "error" ? "newsletter-error" : undefined}
          className="min-w-0 flex-1 bg-transparent py-2 text-sm text-[var(--color-ink)] outline-none placeholder:text-[var(--color-graphite)]"
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="px-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-ink)] hover:text-[var(--color-signal)] disabled:opacity-60"
        >
          {status === "submitting" ? "..." : "Subscribe"}
        </button>
      </div>
      {status === "error" ? (
        <p id="newsletter-error" className="mt-2 text-xs text-[var(--color-signal)]">
          Enter a valid email address.
        </p>
      ) : (
        <p className="mt-3 text-[11px] leading-5 text-[var(--color-graphite)]">
          By subscribing you agree to our Privacy Policy.
        </p>
      )}
    </form>
  );
}
