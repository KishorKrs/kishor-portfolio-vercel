import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { SkillsAndBackground } from "@/components/SkillsAndBackground";
import { ContactSection } from "@/components/ContactSection";
import { profile } from "@/data/profile";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsAndBackground />
        <ContactSection />
      </main>
      <footer className="border-t border-[var(--border)] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-[var(--fg-subtle)] sm:flex-row sm:px-6 lg:px-8">
          <p>
            © 2026 {profile.name}. Built with Next.js &amp; Tailwind CSS.
          </p>
          <div className="flex items-center gap-4">
            <a href="#top" className="hover:text-[var(--fg)]">
              Back to top
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--fg)]"
            >
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`} className="hover:text-[var(--fg)]">
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
