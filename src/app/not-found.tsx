"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { AtelierLink } from "@/components/AtelierLinkButton";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <section className="py-section md:py-section-lg px-gutter-lg md:px-page-margin max-w-3xl mx-auto text-center flex flex-col items-center gap-gutter-xl">
      <div className="flex flex-col items-center gap-gutter-md">
        <span className="font-label text-label-sm uppercase text-on-surface-variant">
          404 · Atelier Minh Khuê
        </span>
        <h1 className="font-display italic text-display-lg-mobile md:text-display-lg text-on-surface text-balance title-painterly-accent title-painterly-accent-center">
          {t("Không tìm thấy trang", "Page Not Found")}
        </h1>
        <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-md">
          {t(
            "Đường dẫn bạn truy cập không tồn tại hoặc đã được chuyển vị trí trong phòng tranh.",
            "The gallery page you are looking for does not exist or has moved."
          )}
        </p>
      </div>

      <AtelierLink
        href="/"
        className="inline-flex items-center gap-gutter-sm text-on-surface font-label text-label-lg uppercase hover:text-on-surface-variant"
      >
        <span
          className="inline-block w-1.5 h-1.5 bg-accent rotate-45"
          aria-hidden="true"
        />
        <span>{t("Quay về trang chủ", "Return to Salon")}</span>
      </AtelierLink>
    </section>
  );
}
