"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { ArrowUpRightIcon, CheckIcon, CopyIcon, LinkedinIcon, MailIcon, MapPinIcon } from "./Icons";

export function HeroSection() {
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

  return (
    <section id="top" className="relative overflow-hidden border-b border-[var(--border)] bg-grid-pattern">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-[var(--accent)]/12 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3.5 py-1 text-xs font-medium text-[var(--accent)]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--accent)]" />
            Currently @ {profile.currentCompany}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-3 py-1 text-xs text-[var(--fg-muted)]">
            <MapPinIcon className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
            {profile.location}
          </span>
        </div>

        <div className="mt-7 max-w-4xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            {profile.name} · {profile.pronouns}
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-[var(--fg)] sm:text-5xl lg:text-6xl">
            Turning raw data into{" "}
            <span className="bg-gradient-to-r from-[var(--accent)] to-[var(--accent-secondary)] bg-clip-text text-transparent">
              operational magic
            </span>
            .
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">
            {profile.narrative}
          </p>
          <blockquote className="mt-4 border-l-2 border-[var(--accent)]/60 pl-4 text-sm italic text-[var(--fg-subtle)]">
            &ldquo;{profile.about}&rdquo;
          </blockquote>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-slate-950 transition-transform hover:-translate-y-0.5"
          >
            Explore Featured Work
            <ArrowUpRightIcon className="h-4 w-4" />
          </a>

          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-4 py-2.5 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)]"
          >
            <LinkedinIcon className="h-4 w-4 text-[var(--accent-secondary)]" />
            LinkedIn Profile
            <ArrowUpRightIcon className="h-3.5 w-3.5 text-[var(--fg-subtle)]" />
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-4 py-2.5 font-mono text-xs font-medium text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
          >
            {copied ? (
              <>
                <CheckIcon className="h-4 w-4 text-[var(--accent)]" />
                Copied {profile.email}
              </>
            ) : (
              <>
                <MailIcon className="h-4 w-4" />
                {profile.email}
                <CopyIcon className="h-3.5 w-3.5 opacity-70" />
              </>
            )}
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {profile.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 backdrop-blur-sm transition-colors hover:border-[var(--border-strong)]"
            >
              <p className="font-mono text-3xl font-bold tracking-tight text-[var(--accent)]">{metric.value}</p>
              <p className="mt-1 text-sm font-semibold text-[var(--fg)]">{metric.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">{metric.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
