"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/data/profile";
import { ArrowUpRightIcon, CheckIcon, CopyIcon, LinkedinIcon, MailIcon, MapPinIcon } from "./Icons";

export function ContactSection() {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleComposeMail = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const emailSubject = encodeURIComponent(subject.trim() || `Portfolio Inquiry from ${name.trim() || "Visitor"}`);
    const emailBody = encodeURIComponent(
      `Hi Kishor,\n\n${message.trim() || "I came across your portfolio and would love to connect."}\n\nBest regards,\n${name.trim() || ""}`
    );
    window.location.href = `mailto:${profile.email}?subject=${emailSubject}&body=${emailBody}`;
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="grid grid-cols-1 gap-8 rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] p-6 sm:p-10 lg:grid-cols-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Connect</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--fg)]">Let&apos;s build something solid.</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
            {profile.availability}. Feel free to reach out for software &amp; data engineering roles, architecture
            collaborations, or technical discussions.
          </p>

          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 p-3.5">
              <div className="flex items-center gap-3 overflow-hidden">
                <MailIcon className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <a
                  href={`mailto:${profile.email}`}
                  className="truncate font-mono text-xs text-[var(--fg)] hover:underline sm:text-sm"
                >
                  {profile.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border)] px-2.5 py-1 font-mono text-xs text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
              >
                {copied ? <CheckIcon className="h-3.5 w-3.5 text-[var(--accent)]" /> : <CopyIcon className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 p-3.5 transition-colors hover:border-[var(--border-strong)]"
            >
              <span className="flex items-center gap-3 text-sm text-[var(--fg)]">
                <LinkedinIcon className="h-4 w-4 text-[var(--accent-secondary)]" />
                linkedin.com/in/kishorkumarsharma
              </span>
              <ArrowUpRightIcon className="h-4 w-4 text-[var(--fg-subtle)]" />
            </a>

            <div className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 p-3.5 text-sm text-[var(--fg-muted)]">
              <MapPinIcon className="h-4 w-4 shrink-0 text-[var(--accent)]" />
              <span>Osaka &amp; Greater Tokyo Area, Japan</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleComposeMail} className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/60 p-5 sm:p-6">
          <p className="text-sm font-semibold text-[var(--fg)]">Quick Email Draft</p>
          <div>
            <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-[var(--fg-muted)]">
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Jane Doe"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-3.5 py-2 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-[var(--fg-muted)]">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              placeholder="Data / Software Engineering Opportunity"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-3.5 py-2 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-[var(--fg-muted)]">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Tell me about the role, team, or project..."
              className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-3.5 py-2 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90"
          >
            <MailIcon className="h-4 w-4" />
            Open Email Draft
          </button>
        </form>
      </div>
    </section>
  );
}
