"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { BriefcaseIcon, ChevronDownIcon, HeartIcon, MapPinIcon } from "./Icons";

type FilterMode = "all" | "engineering" | "volunteering";

export function ExperienceSection() {
  const [filter, setFilter] = useState<FilterMode>("all");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    usj: true,
    nankai: true,
    cotiviti: true,
  });

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const items = profile.experiences.filter((item) => (filter === "all" ? true : item.category === filter));

  return (
    <section id="experience" className="border-y border-[var(--border)] bg-[var(--bg-elevated)]/40">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Career Journey</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--fg)]">Experience &amp; Volunteering</h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--fg-muted)]">
              From C++/CUDA simulations and 3D CAD viewers in Nepal and Thailand to high-volume railways and attractions
              engineering in Japan.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: "All Roles (9)" },
                { id: "engineering", label: "Engineering (8)" },
                { id: "volunteering", label: "Volunteering (1)" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  filter === tab.id
                    ? "bg-[var(--accent)] text-slate-950"
                    : "border border-[var(--border)] bg-[var(--bg-card)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative mt-10 space-y-5 before:absolute before:bottom-4 before:left-4 before:top-4 before:w-px before:bg-[var(--border)] sm:before:left-6">
          {items.map((item) => {
            const isExpanded = Boolean(expandedIds[item.id]);
            const isVolunteering = item.category === "volunteering";

            return (
              <div key={item.id} className="relative pl-11 sm:pl-16">
                <span
                  className={`absolute left-1.5 top-5 flex h-5 w-5 items-center justify-center rounded-full border sm:left-3.5 sm:h-6 sm:w-6 ${
                    isVolunteering
                      ? "border-amber-400/50 bg-amber-400/15 text-amber-400"
                      : "border-[var(--border-strong)] bg-[var(--bg)] text-[var(--accent)]"
                  }`}
                >
                  {isVolunteering ? <HeartIcon className="h-3 w-3" /> : <BriefcaseIcon className="h-3 w-3" />}
                </span>

                <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 transition-colors hover:border-[var(--border-strong)]">
                  <button
                    type="button"
                    onClick={() => toggleExpand(item.id)}
                    aria-expanded={isExpanded}
                    className="flex w-full items-start justify-between gap-4 text-left"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-semibold text-[var(--fg)] sm:text-lg">{item.role}</h3>
                        {item.employmentType && (
                          <span className="rounded-md border border-[var(--border)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-[var(--fg-muted)]">
                            {item.employmentType}
                          </span>
                        )}
                      </div>

                      <p className="mt-1 text-sm font-medium text-[var(--accent-secondary)]">{item.company}</p>

                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--fg-subtle)]">
                        <span className="font-mono">
                          {item.period} · {item.duration}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPinIcon className="h-3.5 w-3.5" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--fg-muted)]">
                      <ChevronDownIcon
                        className={`h-4 w-4 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                      />
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="mt-4 border-t border-[var(--border)] pt-4">
                      <p className="text-sm leading-relaxed text-[var(--fg-muted)]">{item.summary}</p>

                      {item.highlights.length > 0 && (
                        <ul className="mt-3 space-y-2">
                          {item.highlights.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--fg-muted)]"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {item.projects && item.projects.length > 0 && (
                        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {item.projects.map((subProject) => (
                            <div
                              key={subProject.name}
                              className="rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 p-3.5"
                            >
                              <p className="font-mono text-xs font-semibold text-[var(--accent)]">{subProject.name}</p>
                              <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                                {subProject.description}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--accent)]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
