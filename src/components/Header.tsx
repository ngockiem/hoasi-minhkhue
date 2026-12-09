"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Header() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) {
        setOpenForPath(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const setMobileOpen = (open: boolean) => {
    setOpenForPath(open ? pathname : null);
  };

  const isExhibitions = pathname.startsWith("/exhibitions");
  const isWorks = pathname.startsWith("/works");
  const isAbout = pathname.startsWith("/about");
  const isContact = pathname.startsWith("/contact");

  return (
    <header className="sticky top-0 z-40 bg-surface/95 border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin h-16 md:h-20 flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] md:gap-gutter-xl">
        {/* Left: 2 Menu Items (Desktop) */}
        <nav
          aria-label="Left Navigation"
          className="hidden md:flex items-center justify-end gap-gutter-xl"
        >
          <Link
            href="/exhibitions"
            aria-current={isExhibitions ? "page" : undefined}
            className={`nav-atelier-link font-label text-label-sm uppercase transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 ${
              isExhibitions
                ? "is-active text-on-surface"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            <span>{t("Triển lãm", "Salon")}</span>
          </Link>
          <Link
            href="/works"
            aria-current={isWorks ? "page" : undefined}
            className={`nav-atelier-link font-label text-label-sm uppercase transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 ${
              isWorks
                ? "is-active text-on-surface"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            <span>{t("Tác phẩm", "Works")}</span>
          </Link>
        </nav>

        {/* Center: Artist / Gallery Wordmark */}
        <Link
          href="/"
          className="font-headline text-headline-sm uppercase tracking-normal md:tracking-widest text-on-surface md:justify-self-center whitespace-nowrap shrink-0"
        >
          <span>Atelier Minh Khuê</span>
        </Link>

        {/* Right: 2 Menu Items + Language Switcher & Mobile Menu Toggle */}
        <div className="flex items-center justify-end md:justify-between gap-gutter-lg">
          <nav
            aria-label="Right Navigation"
            className="hidden md:flex items-center gap-gutter-xl"
          >
            <Link
              href="/about"
              aria-current={isAbout ? "page" : undefined}
              className={`nav-atelier-link font-label text-label-sm uppercase transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 ${
                isAbout
                  ? "is-active text-on-surface"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              <span>{t("Về họa sĩ", "About")}</span>
            </Link>
            <Link
              href="/contact"
              aria-current={isContact ? "page" : undefined}
              className={`nav-atelier-link font-label text-label-sm uppercase transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 ${
                isContact
                  ? "is-active text-on-surface"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              <span>{t("Liên hệ", "Contact")}</span>
            </Link>
          </nav>

          <div
            className="flex items-center gap-gutter-sm font-label text-label-sm uppercase shrink-0"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang("vi")}
              className={`border-b pb-0.5 transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap ${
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
              className={`border-b pb-0.5 transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap ${
                lang === "en"
                  ? "text-on-surface border-accent"
                  : "text-on-surface-variant border-transparent hover:text-on-surface"
              }`}
            >
              <span>EN</span>
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            id="mobile-menu-toggle"
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
            className={`md:hidden inline-flex items-center justify-center w-10 h-10 text-on-surface border border-outline-variant bg-surface/80 transition-colors duration-state-change ease-state-change cursor-pointer shrink-0 ${
              mobileOpen ? "is-open" : ""
            }`}
          >
            <span className="burger-lines" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
        </div>
      </div>

      {/* Editorial Mobile Salon Drawer */}
      <div
        id="mobile-menu"
        className={`mobile-drawer fixed inset-x-0 top-16 bottom-0 z-30 md:hidden gallery-canvas-bg border-t border-accent overflow-y-auto px-gutter-lg py-gutter-xl flex flex-col justify-between ${
          mobileOpen ? "is-open" : ""
        }`}
      >
        <div className="flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-sm">
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              {t("Mục lục phòng tranh", "Gallery Index")}
            </span>
            <span className="font-display italic text-body-md text-on-surface-variant">
              Milan · Hà Nội
            </span>
          </div>

          <nav aria-label="Mobile Navigation" className="flex flex-col">
            <Link
              href="/exhibitions"
              onClick={() => setMobileOpen(false)}
              className="mobile-nav-link mobile-nav-item group flex items-center justify-between py-4 border-b border-outline-variant hover:border-accent"
            >
              <div className="flex items-baseline gap-gutter-md">
                <span
                  className={`font-display italic text-headline-sm ${
                    isExhibitions ? "text-primary" : "text-on-surface-variant"
                  }`}
                >
                  01
                </span>
                <div className="flex flex-col">
                  <span className="font-headline text-headline-sm uppercase tracking-wider text-on-surface">
                    {t("Triển lãm", "Salon")}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {t("Sự kiện & Triển lãm", "Exhibitions & Events")}
                  </span>
                </div>
              </div>
              <span className="inline-flex items-center gap-2">
                {isExhibitions ? (
                  <span
                    className="inline-block w-1.5 h-1.5 bg-primary rotate-45"
                    aria-hidden="true"
                  />
                ) : (
                  <ArrowRight
                    className="w-[18px] h-[18px] text-on-surface-variant group-hover:text-on-surface transition-colors"
                    aria-hidden="true"
                  />
                )}
              </span>
            </Link>

            <Link
              href="/works"
              onClick={() => setMobileOpen(false)}
              className="mobile-nav-link mobile-nav-item group flex items-center justify-between py-4 border-b border-outline-variant hover:border-accent"
            >
              <div className="flex items-baseline gap-gutter-md">
                <span
                  className={`font-display italic text-headline-sm ${
                    isWorks ? "text-primary" : "text-on-surface-variant"
                  }`}
                >
                  02
                </span>
                <div className="flex flex-col">
                  <span className="font-headline text-headline-sm uppercase tracking-wider text-on-surface">
                    {t("Tác phẩm", "Works")}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {t("Danh mục & Ấn bản", "Selected Catalog")}
                  </span>
                </div>
              </div>
              <span className="inline-flex items-center gap-2">
                {isWorks ? (
                  <span
                    className="inline-block w-1.5 h-1.5 bg-primary rotate-45"
                    aria-hidden="true"
                  />
                ) : (
                  <ArrowRight
                    className="w-[18px] h-[18px] text-on-surface-variant group-hover:text-on-surface transition-colors"
                    aria-hidden="true"
                  />
                )}
              </span>
            </Link>

            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="mobile-nav-link mobile-nav-item group flex items-center justify-between py-4 border-b border-outline-variant hover:border-accent"
            >
              <div className="flex items-baseline gap-gutter-md">
                <span
                  className={`font-display italic text-headline-sm ${
                    isAbout ? "text-primary" : "text-on-surface-variant"
                  }`}
                >
                  03
                </span>
                <div className="flex flex-col">
                  <span className="font-headline text-headline-sm uppercase tracking-wider text-on-surface">
                    {t("Về họa sĩ", "About")}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {t("Tiểu sử & Xưởng vẽ", "Biography & Studio")}
                  </span>
                </div>
              </div>
              <span className="inline-flex items-center gap-2">
                {isAbout ? (
                  <span
                    className="inline-block w-1.5 h-1.5 bg-primary rotate-45"
                    aria-hidden="true"
                  />
                ) : (
                  <ArrowRight
                    className="w-[18px] h-[18px] text-on-surface-variant group-hover:text-on-surface transition-colors"
                    aria-hidden="true"
                  />
                )}
              </span>
            </Link>

            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mobile-nav-link mobile-nav-item group flex items-center justify-between py-4 border-b border-outline-variant hover:border-accent"
            >
              <div className="flex items-baseline gap-gutter-md">
                <span
                  className={`font-display italic text-headline-sm ${
                    isContact ? "text-primary" : "text-on-surface-variant"
                  }`}
                >
                  04
                </span>
                <div className="flex flex-col">
                  <span className="font-headline text-headline-sm uppercase tracking-wider text-on-surface">
                    {t("Liên hệ", "Contact")}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {t("Thưởng lãm riêng tư", "Private Viewings")}
                  </span>
                </div>
              </div>
              <span className="inline-flex items-center gap-2">
                {isContact ? (
                  <span
                    className="inline-block w-1.5 h-1.5 bg-primary rotate-45"
                    aria-hidden="true"
                  />
                ) : (
                  <ArrowRight
                    className="w-[18px] h-[18px] text-on-surface-variant group-hover:text-on-surface transition-colors"
                    aria-hidden="true"
                  />
                )}
              </span>
            </Link>
          </nav>
        </div>

        <div className="pt-gutter-xl border-t border-outline-variant flex flex-col gap-gutter-xs text-center">
          <span className="font-label text-label-sm uppercase text-on-surface-variant">
            Atelier Minh Khuê
          </span>
          <a
            href="mailto:contact@atelierminhkhue.com"
            className="font-body text-body-sm text-on-surface hover:text-on-surface-variant"
          >
            contact@atelierminhkhue.com
          </a>
        </div>
      </div>
    </header>
  );
}
