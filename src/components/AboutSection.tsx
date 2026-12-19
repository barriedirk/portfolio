/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { IconDownload } from "./Icons";

export interface AboutFact {
  label: string;
  value: string;
}

export interface AboutTranslations {
  sectionTitle: string;
  paragraphs: string[];
  facts: AboutFact[];
  cvBtn: string;
  cvAria: string;
  cvHref: string;
}

interface AboutSectionProps {
  t: AboutTranslations;
}

/**
 * Presentation block that introduces Barrie: positioning copy, a compact fact
 * sheet and a download link to the CV matching the active language.
 */
export const AboutSection: React.FC<AboutSectionProps> = ({ t }) => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative max-w-[1110px] mx-auto px-4 md:px-8 lg:px-0 lg:pt-8 pb-20 md:pb-[100px] lg:pb-[120px]"
    >
      <div className="flex flex-col lg:flex-row lg:items-start gap-10 md:gap-12 lg:gap-16">
        {/* Positioning copy */}
        <div className="w-full max-w-[610px]">
          <h2 id="about-heading" className="heading-xl text-white">
            {t.sectionTitle}
          </h2>

          <div className="mt-6 md:mt-8 lg:mt-10 space-y-4 md:space-y-5">
            {t.paragraphs.map((paragraph) => (
              <p key={paragraph} className="body-l text-[#D9D9D9]">
                {paragraph}
              </p>
            ))}
          </div>

          <a
            href={t.cvHref}
            download
            aria-label={t.cvAria}
            className="btn-underline mt-8 md:mt-10 focus-visible:outline-2 focus-visible:outline-[#4EE1A0] focus-visible:outline-offset-6"
          >
            {t.cvBtn}
            <IconDownload className="w-4 h-4 md:w-5 md:h-5" />
          </a>
        </div>

        {/* Fact sheet */}
        <dl className="w-full lg:max-w-[420px] grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 lg:mt-1">
          {t.facts.map((fact) => (
            <div
              key={fact.label}
              className="border border-white/25 p-4 md:p-5 bg-white/[0.02]"
            >
              <dt className="text-[11px] md:text-xs font-bold uppercase tracking-[1.5px] text-[#4EE1A0]">
                {fact.label}
              </dt>
              <dd className="mt-1.5 text-[15px] md:text-base font-medium text-white leading-snug">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
