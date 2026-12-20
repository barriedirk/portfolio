/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Language } from "../data/translations";
import { IconDownload } from "./Icons";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { SocialLinks } from "./SocialLinks";

interface SiteHeaderProps {
  logo: string;
  socialAria: string;
  langToggleAria: string;
  opensInNewTab: string;
  lang: Language;
  setLang: (lang: Language) => void;
  cvHref: string;
  cvAria: string;
  homeHref?: string;
  onHomeClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}

/**
 * Top navigation bar: logo, social links, CV download, and language switcher.
 */
export const SiteHeader: React.FC<SiteHeaderProps> = ({
  logo,
  socialAria,
  langToggleAria,
  opensInNewTab,
  lang,
  setLang,
  cvHref,
  cvAria,
  homeHref = "#top",
  onHomeClick,
}) => {
  return (
    <header className="site-header relative z-30 max-w-[1110px] mx-auto px-4 md:px-8 lg:px-0 pt-5 md:pt-[29px] lg:pt-[39px] flex flex-col md:flex-row items-center justify-between gap-5">
      <a
        href={homeHref}
        onClick={onHomeClick}
        className="text-[24px] md:text-[32px] leading-[32px] font-bold tracking-[-0.33px] md:tracking-[-0.44px] text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#4EE1A0] focus-visible:outline-offset-4 rounded-sm"
      >
        {logo}
      </a>

      <div className="flex items-center gap-4 sm:gap-5 md:gap-6 md:pr-[30px]">
        <SocialLinks
          ariaLabel={socialAria}
          opensInNewTabLabel={opensInNewTab}
          className="gap-5 md:gap-6"
        />
        <a
          href={cvHref}
          download
          aria-label={cvAria}
          className="inline-flex items-center gap-1.5 text-[12px] md:text-[13px] font-bold tracking-[1.5px] uppercase text-[#D9D9D9]/70 hover:text-[#4EE1A0] focus-visible:text-[#4EE1A0] focus-visible:outline-2 focus-visible:outline-[#4EE1A0] focus-visible:outline-offset-4 transition-colors rounded-sm"
        >
          CV
          <IconDownload className="w-3.5 h-3.5" />
        </a>
        <LanguageSwitcher
          lang={lang}
          setLang={setLang}
          ariaLabel={langToggleAria}
          size="md"
        />
      </div>
    </header>
  );
};
