/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Language, TRANSLATIONS, TranslatedProject } from "./data/translations";
import { useRoute, type AppRoute } from "./hooks/useRoute";
import { prefersReducedMotion } from "./utils/motion";
import { ProjectModal } from "./components/ProjectModal";
import { DesignSystemModal } from "./components/DesignSystemModal";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { ProjectsList } from "./components/ProjectsList";
import { ProjectsArchiveSection } from "./components/ProjectsArchiveSection";
import { ContactSection } from "./components/ContactSection";
import { SiteHeader } from "./components/SiteHeader";
import Footer from "./components/Footer";

const FEATURED_PROJECT_COUNT = 6;

export default function App() {
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const contactSectionRef = useRef<HTMLElement | null>(null);

  const { route, navigate } = useRoute();

  // Language state (default 'en' per Frontend Mentor challenge, or user preference)
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem("barrie_freyre_lang");
      if (saved === "es" || saved === "en") return saved;
    } catch {
      // Ignore localStorage access issues
    }
    return "en";
  });

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    try {
      localStorage.setItem("barrie_freyre_lang", lang);
      document.documentElement.lang = lang;
    } catch {
      // Ignore localStorage access issues
    }
  }, [lang]);

  useEffect(() => {
    document.title =
      route === "projects" ? t.projects.pageTitle : t.homePageTitle;
  }, [route, t.homePageTitle, t.projects.pageTitle]);

  // Route changes replace the visible view; route focus to the main container
  // so keyboard and screen-reader users land in the new context.
  const isInitialRoute = useRef(true);
  useEffect(() => {
    if (isInitialRoute.current) {
      isInitialRoute.current = false;
      return;
    }
    document.getElementById("content")?.focus({ preventScroll: true });
  }, [route]);

  const [selectedProject, setSelectedProject] =
    useState<TranslatedProject | null>(null);
  const [modalMode, setModalMode] = useState<"preview" | "code">("preview");
  const [isDesignSystemOpen, setIsDesignSystemOpen] = useState(false);

  // Re-sync selected project when language changes
  useEffect(() => {
    if (selectedProject) {
      const updated = t.projects.list.find((p) => p.id === selectedProject.id);
      if (updated) setSelectedProject(updated);
    }
  }, [lang, t.projects.list, selectedProject]);

  const scrollToContact = () => {
    contactSectionRef.current?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
    setTimeout(() => {
      nameInputRef.current?.focus();
    }, 450);
  };

  const handleRouteClick = (
    event: MouseEvent<HTMLAnchorElement>,
    target: AppRoute,
  ) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    setSelectedProject(null);
    navigate(target);
  };

  const openProjectModal = (
    project: TranslatedProject,
    mode: "preview" | "code",
  ) => {
    setSelectedProject(project);
    setModalMode(mode);
  };

  const isProjectsPage = route === "projects";
  const homeHref = isProjectsPage ? "#/" : "#top";
  const handleHomeClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (isProjectsPage) {
      handleRouteClick(event, "home");
      return;
    }
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  const handleSkipLink = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    const main = document.getElementById("content");
    main?.focus();
    main?.scrollIntoView();
  };

  return (
    <>
      {/* Skip Link for Keyboard Accessibility */}
      <a href="#content" className="skip-link" onClick={handleSkipLink}>
        {t.header.skipToContent}
      </a>

      {/* Main Page Layout Wrapper (native modal dialogs make it inert while open) */}
      <div className="min-h-dvh bg-[#151515] text-white relative overflow-x-clip">
        <SiteHeader
          logo={t.header.logo}
          socialAria={t.header.socialAria}
          langToggleAria={t.header.langToggleAria}
          opensInNewTab={t.header.opensInNewTab}
          lang={lang}
          setLang={setLang}
          cvHref={t.about.cvHref}
          cvAria={t.about.cvAria}
          homeHref={homeHref}
          onHomeClick={handleHomeClick}
        />

        {/* PRIMARY MAIN LANDMARK */}
        <main id="content" tabIndex={-1} className="outline-none">
          {isProjectsPage ? (
            <ProjectsArchiveSection
              t={t.projects}
              onOpenModal={openProjectModal}
              onHomeClick={(event) => handleRouteClick(event, "home")}
            />
          ) : (
            <>
              <HeroSection
                t={t.hero}
                cv={{
                  href: t.about.cvHref,
                  label: t.about.cvBtn,
                  ariaLabel: t.about.cvAria,
                }}
                onContactClick={scrollToContact}
              />

              {/* ABOUT SECTION */}
              <AboutSection t={t.about} />

              {/* EXPERIENCE SECTION */}
              <ExperienceSection t={t.experience} />

              {/* PROJECTS SECTION (featured subset; full archive lives at /projects) */}
              <section
                id="projects"
                aria-labelledby="projects-heading"
                className="max-w-[1110px] mx-auto px-4 md:px-8 lg:px-0 pb-20 md:pb-[100px] lg:pb-[139px]"
              >
                {/* Section Header */}
                <div className="flex flex-col items-start gap-4 mb-5 md:mb-6 sm:flex-row sm:items-center sm:justify-between">
                  <h2 id="projects-heading" className="heading-xl text-white">
                    {t.projects.sectionTitle}
                  </h2>
                  <a
                    href="#/projects"
                    onClick={(event) => handleRouteClick(event, "projects")}
                    className="btn-underline shrink-0"
                  >
                    {t.projects.viewAllBtn(t.projects.list.length)}
                  </a>
                </div>

                {/* Honest framing for challenge-based work */}
                <p className="body-l text-[#D9D9D9] max-w-[760px] mb-10 md:mb-[60px] lg:mb-20">
                  {t.projects.intro}
                </p>

                {/* Featured Projects 2-Column Grid */}
                <ProjectsList
                  projects={t.projects.list.slice(0, FEATURED_PROJECT_COUNT)}
                  viewProjectText={t.projects.viewProject}
                  viewCodeText={t.projects.viewCode}
                  liveDemoLabel={t.projects.liveDemoLabel}
                  githubLabel={t.projects.githubLabel}
                  challengeBadge={t.projects.challengeBadge}
                  liveSiteTooltip={t.projects.liveSiteTooltip}
                  githubTooltip={t.projects.githubTooltip}
                  onOpenModal={openProjectModal}
                />
              </section>

              {/* CONTACT SECTION */}
              <ContactSection
                sectionRef={contactSectionRef}
                nameInputRef={nameInputRef}
                t={{
                  title: t.contact.title,
                  description: t.contact.description,
                  nameLabel: t.contact.nameLabel,
                  emailLabel: t.contact.emailLabel,
                  messageLabel: t.contact.messageLabel,
                  namePlaceholder: t.contact.namePlaceholder,
                  emailPlaceholder: t.contact.emailPlaceholder,
                  messagePlaceholder: t.contact.messagePlaceholder,
                  sendBtn: t.contact.sendBtn,
                  successMessage: t.contact.successMessage,
                  submissionErrorMessage: t.contact.submissionErrorMessage,
                  errors: t.contact.errors,
                }}
              />
            </>
          )}
        </main>

        {/* BOTTOM FOOTER BAR */}
        <Footer
          t={{ footer: t.footer, header: t.header }}
          lang={lang}
          setLang={setLang}
          setIsDesignSystemOpen={setIsDesignSystemOpen}
          homeHref={homeHref}
          onHomeClick={handleHomeClick}
        />
      </div>

      {/* Interactive Project Preview / Code Modal */}
      <ProjectModal
        project={selectedProject}
        initialMode={modalMode}
        t={t.projects}
        onClose={() => setSelectedProject(null)}
      />

      {/* Interactive Design System Reference Modal */}
      <DesignSystemModal
        isOpen={isDesignSystemOpen}
        t={t.designSystem}
        onClose={() => setIsDesignSystemOpen(false)}
      />
    </>
  );
}
