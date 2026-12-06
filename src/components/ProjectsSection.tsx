"use client";

import { useState } from "react";
import { profile, type FeaturedProject } from "@/data/profile";

const domains: Array<"All" | FeaturedProject["domain"]> = [
  "All",
  "Data & Cloud",
  "Full-Stack",
  "3D & Systems",
];

export function ProjectsSection() {
  const [activeDomain, setActiveDomain] = useState<(typeof domains)[number]>("All");

  const visibleProjects =
    activeDomain === "All"
      ? profile.featuredProjects
      : profile.featuredProjects.filter((project) => project.domain === activeDomain);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Selected Systems</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--fg)]">Featured Work &amp; Impact</h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--fg-muted)]">
            Production data pipelines, serverless cloud transformations, high-traffic web platforms, and 3D CAD tools
            shipped across Japan, Thailand, and Nepal.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by domain">
          {domains.map((domain) => {
            const active = activeDomain === domain;
            return (
              <button
                key={domain}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveDomain(domain)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-[var(--accent)] text-slate-950"
                    : "border border-[var(--border)] bg-[var(--bg-card)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                }`}
              >
                {domain}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)]"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--accent)]">
                  {project.domain}
                </span>
                <span className="font-mono text-[11px] text-[var(--fg-subtle)]">{project.period}</span>
              </div>

              <h3 className="mt-4 text-lg font-semibold leading-snug text-[var(--fg)]">{project.title}</h3>
              <p className="mt-1 text-xs font-medium text-[var(--accent-secondary)]">{project.organization}</p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">{project.summary}</p>

              <ul className="mt-4 space-y-2 border-t border-[var(--border)] pt-4">
                {project.impact.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-xs leading-relaxed text-[var(--fg-muted)]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[var(--border)] px-2 py-0.5 font-mono text-[11px] text-[var(--fg-muted)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
