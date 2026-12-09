"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { lang, setLang, t } = useLanguage();

  return (
    <footer className="border-t border-accent bg-surface">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-gutter-xl grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-center text-center md:text-left">
        {/* Left: Artist Name + Copyright */}
        <p className="font-body text-body-sm text-on-surface-variant">
          {t(
            "© 2026 Trần Minh Khuê. Bảo lưu mọi quyền.",
            "© 2026 Trần Minh Khuê. All rights reserved."
          )}
        </p>

        {/* Center: Instagram & Email */}
        <div className="flex flex-wrap items-center justify-center gap-gutter-lg">
          <a
            href="https://instagram.com/atelierminhkhue"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-body-sm text-on-surface hover:text-on-surface-variant transition-colors duration-state-change ease-state-change"
          >
            <span>Instagram · @atelierminhkhue</span>
          </a>
          <a
            href="mailto:contact@atelierminhkhue.com"
            className="font-body text-body-sm text-on-surface hover:text-on-surface-variant transition-colors duration-state-change ease-state-change"
          >
            <span>contact@atelierminhkhue.com</span>
          </a>
        </div>

        {/* Right: Repeated Language Toggle */}
        <div
          className="flex items-center justify-center md:justify-end gap-gutter-sm font-label text-label-sm uppercase"
          role="group"
          aria-label="Footer language switcher"
        >
          <button
            type="button"
            onClick={() => setLang("vi")}
            className={`border-b pb-0.5 transition-colors duration-state-change ease-state-change cursor-pointer ${
              lang === "vi"
                ? "text-on-surface border-accent"
                : "text-on-surface-variant border-transparent hover:text-on-surface"
            }`}
          >
            <span>VI</span>
          </button>
          <span className="text-on-surface-variant" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            onClick={() => setLang("en")}
            className={`border-b pb-0.5 transition-colors duration-state-change ease-state-change cursor-pointer ${
              lang === "en"
                ? "text-on-surface border-accent"
                : "text-on-surface-variant border-transparent hover:text-on-surface"
            }`}
          >
            <span>EN</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
