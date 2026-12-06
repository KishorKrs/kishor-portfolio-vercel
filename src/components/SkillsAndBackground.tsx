"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { GlobeIcon, GraduationCapIcon, HeartIcon } from "./Icons";

export function SkillsAndBackground() {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  return (
    <>
      <section id="skills" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Technical Stack</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--fg)]">Skills &amp; Capabilities</h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--fg-muted)]">
              End-to-end engineering spanning cloud data infrastructure, Python/TypeScript web applications, 3D graphics,
              and systems programming.
            </p>
          </div>

          <div className="w-full sm:w-64">
            <label htmlFor="skill-filter" className="sr-only">
              Filter skills
            </label>
            <input
              id="skill-filter"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter skills (e.g. AWS, Python)..."
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-3.5 py-2 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {profile.skillGroups.map((group) => {
            const matchedSkills = normalizedQuery
              ? group.skills.filter((skill) => skill.toLowerCase().includes(normalizedQuery))
              : group.skills;

            if (normalizedQuery && matchedSkills.length === 0) {
              return null;
            }

            return (
              <div
                key={group.title}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 transition-colors hover:border-[var(--border-strong)]"
              >
                <h3 className="text-lg font-semibold text-[var(--fg)]">{group.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">{group.description}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {matchedSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[var(--border)] bg-[var(--bg)]/60 px-2.5 py-1 font-mono text-xs text-[var(--fg)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section id="background" className="border-t border-[var(--border)] bg-[var(--bg-elevated)]/40">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6">
              <div className="flex items-center gap-2.5 text-[var(--accent)]">
                <GraduationCapIcon className="h-5 w-5" />
                <h2 className="text-lg font-semibold text-[var(--fg)]">Education</h2>
              </div>

              <div className="mt-5 space-y-5">
                {profile.education.map((edu) => (
                  <div key={edu.institution} className="border-l-2 border-[var(--border-strong)] pl-4">
                    <h3 className="text-sm font-semibold text-[var(--fg)]">{edu.institution}</h3>
                    <p className="mt-0.5 text-xs text-[var(--fg-muted)]">{edu.degree}</p>
                    <p className="mt-1 font-mono text-[11px] text-[var(--fg-subtle)]">
                      {edu.period}
                      {edu.grade ? ` · ${edu.grade}` : ""}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6">
              <div className="flex items-center gap-2.5 text-[var(--accent-secondary)]">
                <GlobeIcon className="h-5 w-5" />
                <h2 className="text-lg font-semibold text-[var(--fg)]">Languages</h2>
              </div>

              <div className="mt-5 space-y-4">
                {profile.languages.map((lang) => (
                  <div key={lang.name}>
                    <div className="flex items-baseline justify-between text-sm">
                      <span className="font-medium text-[var(--fg)]">{lang.name}</span>
                      <span className="text-xs text-[var(--fg-muted)]">{lang.proficiency}</span>
                    </div>
                    <div className="mt-1.5 flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((step) => (
                        <span
                          key={step}
                          className={`h-1.5 flex-1 rounded-full ${
                            step <= lang.level ? "bg-[var(--accent-secondary)]" : "bg-[var(--border)]"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6">
              <div className="flex items-center gap-2.5 text-amber-400">
                <HeartIcon className="h-5 w-5" />
                <h2 className="text-lg font-semibold text-[var(--fg)]">Causes &amp; Community</h2>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[var(--fg-muted)]">
                Active volunteer with <span className="font-semibold text-[var(--fg)]">The Prem Rawat Foundation</span>{" "}
                since 2011, supporting local meal programs, free education, and community relief initiatives.
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {profile.causes.map((cause) => (
                  <span
                    key={cause}
                    className="rounded-md border border-[var(--border)] bg-[var(--bg)]/60 px-2.5 py-1 text-[11px] text-[var(--fg-muted)]"
                  >
                    {cause}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
