import React from "react";
import { TranslatedProject, Translations } from "../data/translations";
import { ProjectsList } from "./ProjectsList";

interface ProjectsArchiveSectionProps {
  t: Translations["projects"];
  onOpenModal: (project: TranslatedProject, mode: "preview" | "code") => void;
  onHomeClick: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}

/**
 * Full archive page for all Frontend Mentor challenges (/projects).
 * Keeps the home page concise while giving every project a crawlable URL.
 */
export const ProjectsArchiveSection: React.FC<ProjectsArchiveSectionProps> = ({
  t,
  onOpenModal,
  onHomeClick,
}) => {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="max-w-[1110px] mx-auto px-4 md:px-8 lg:px-0 pt-12 md:pt-16 lg:pt-20 pb-20 md:pb-[100px] lg:pb-[139px]"
    >
      <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-start sm:justify-between mb-8 md:mb-12">
        <div className="min-w-0">
          <h1 id="projects-heading" className="heading-xl text-white">
            {t.allTitle}
          </h1>
          <p className="body-l text-[#D9D9D9] max-w-[760px] mt-5">
            {t.allIntro(t.list.length)}
          </p>
        </div>
        <a
          href="#/"
          onClick={onHomeClick}
          className="btn-underline shrink-0"
        >
          {t.backToPortfolio}
        </a>
      </div>

      <ProjectsList
        projects={t.list}
        viewProjectText={t.viewProject}
        viewCodeText={t.viewCode}
        liveDemoLabel={t.liveDemoLabel}
        githubLabel={t.githubLabel}
        challengeBadge={t.challengeBadge}
        liveSiteTooltip={t.liveSiteTooltip}
        githubTooltip={t.githubTooltip}
        onOpenModal={onOpenModal}
      />
    </section>
  );
};
