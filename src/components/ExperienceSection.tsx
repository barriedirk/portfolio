/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

export interface ExperienceJob {
  dates: string;
  location: string;
  role: string;
  company: string;
  description: string;
  bullets: string[];
  stack: string;
}

export interface ExperienceTranslations {
  sectionTitle: string;
  jobs: ExperienceJob[];
  earlierNote: string;
}

interface ExperienceSectionProps {
  t: ExperienceTranslations;
}

/**
 * Compact vertical timeline of professional roles. Renders an ordered list so
 * the reading order stays meaningful for assistive technology.
 */
export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ t }) => {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative max-w-[1110px] mx-auto px-4 md:px-8 lg:px-0 pb-20 md:pb-[100px] lg:pb-[140px]"
    >
      <h2 id="experience-heading" className="heading-xl text-white">
        {t.sectionTitle}
      </h2>

      <ol className="mt-10 md:mt-[60px] border-t border-white/15">
        {t.jobs.map((job) => (
          <li
            key={`${job.company}-${job.dates}`}
            className="grid gap-3 md:grid-cols-[210px_1fr] md:gap-8 lg:gap-12 py-8 md:py-10 border-b border-white/15"
          >
            {/* Dates + location */}
            <div className="md:pt-1">
              <p className="text-sm md:text-[15px] font-bold uppercase tracking-[1.5px] text-[#4EE1A0] md:whitespace-nowrap">
                {job.dates}
              </p>
              <p className="mt-1 text-sm text-white/60">{job.location}</p>
            </div>

            {/* Role detail */}
            <div>
              <h3 className="heading-m text-white">{job.role}</h3>
              <p className="mt-1 text-[15px] md:text-base font-bold text-[#4EE1A0]">
                {job.company}
              </p>
              <p className="body-l text-[#D9D9D9] mt-4">{job.description}</p>

              <ul className="mt-4 space-y-2 list-disc pl-5 marker:text-[#4EE1A0] text-[15px] md:text-base leading-relaxed text-[#D9D9D9]">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>

              <p className="mt-4 text-[13px] md:text-sm text-white/55">
                <span className="font-bold uppercase tracking-[1.2px] text-white/70">
                  Stack
                </span>{" "}
                · {job.stack}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-6 text-sm text-white/50">{t.earlierNote}</p>
    </section>
  );
};
