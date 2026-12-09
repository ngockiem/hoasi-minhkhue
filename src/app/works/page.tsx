"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Award, Maximize2, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  CATALOG_WORKS,
  CatalogWorkItem,
  WorkCategory,
} from "@/data/galleryData";
import { AtelierLink } from "@/components/AtelierLinkButton";
import { GalleryImage } from "@/components/GalleryImage";

type FilterValue = "all" | WorkCategory;

const PAGE_SIZE = 9;

const CATEGORY_TABS: {
  value: FilterValue;
  vi: string;
  en: string;
}[] = [
  { value: "all", vi: "Tất cả tác phẩm (21)", en: "All Works (21)" },
  { value: "oil", vi: "Sơn dầu vải lanh (9)", en: "Oil on Linen (9)" },
  {
    value: "study",
    vi: "Ký họa & Nghiên cứu (6)",
    en: "Studies & Sketches (6)",
  },
  { value: "edition", vi: "Ấn bản & Lưu trữ (6)", en: "Editions & Archive (6)" },
];

export default function WorksPage() {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<FilterValue>("all");
  const [page, setPage] = useState(1);

  const [selectedWork, setSelectedWork] = useState<CatalogWorkItem | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const gridTopRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const filteredWorks =
    filter === "all"
      ? CATALOG_WORKS
      : CATALOG_WORKS.filter((item) => item.category === filter);

  const total = filteredWorks.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;
  const endIdx = Math.min(startIdx + PAGE_SIZE, total);
  const visibleWorks = filteredWorks.slice(startIdx, endIdx);

  const handleFilterChange = (next: FilterValue) => {
    setFilter(next);
    setPage(1);
  };

  const goToPage = (nextPage: number) => {
    setPage(nextPage);
    if (gridTopRef.current) {
      gridTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const openModal = (item: CatalogWorkItem) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setSelectedWork(item);
    setModalVisible(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setModalVisible(true);
      });
    });
  };

  const closeModal = () => {
    setModalVisible(false);
    closeTimerRef.current = window.setTimeout(() => {
      setSelectedWork(null);
      closeTimerRef.current = null;
    }, 500);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedWork) {
        closeModal();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, [selectedWork]);

  return (
    <>
      {/* 2. Centered Editorial Page Header & Category Filter */}
      <section className="pt-gutter-xl md:pt-section pb-gutter-xl px-gutter-lg md:px-page-margin max-w-7xl mx-auto flex flex-col gap-gutter-xl">
        <header className="flex flex-col items-center text-center gap-gutter-md max-w-2xl mx-auto">
          <h1 className="font-display italic text-display-lg-mobile md:text-display-lg text-on-surface text-balance title-painterly-accent title-painterly-accent-center">
            {t("Danh mục Tác phẩm", "Selected Works & Catalog")}
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            {t(
              "Tuyển tập các tác phẩm sơn dầu trên vải lanh, ký họa nghiên cứu và ấn bản giới hạn giai đoạn 2018–2025. Chọn từng tác phẩm để xem chi tiết khung tranh và quyền sở hữu.",
              "A curated catalog of oil paintings on linen, observational studies, and limited editions from 2018–2025. Select any work to inspect framing details and ownership rights."
            )}
          </p>
        </header>

        {/* Category Filter Bar */}
        <div className="border-y border-outline-variant py-gutter-md flex flex-col gap-gutter-md">
          <div
            className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-sm w-full"
            role="tablist"
            aria-label={t("Phân loại tác phẩm", "Artwork Categories")}
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = filter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(tab.value)}
                  className={`cat-tab w-full inline-flex items-center justify-center text-center font-label text-label-sm uppercase px-gutter-md py-3 border cursor-pointer ${
                    isActive
                      ? "is-active border-accent"
                      : "border-outline-variant bg-surface text-on-surface-variant hover:border-accent hover:text-on-surface"
                  }`}
                >
                  <span>{lang === "vi" ? tab.vi : tab.en}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Works Grid by Category */}
      <section
        ref={gridTopRef}
        className="pb-section md:pb-section-lg px-gutter-lg md:px-page-margin max-w-7xl mx-auto scroll-mt-24"
      >
        <div
          id="works-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl items-stretch"
        >
          {visibleWorks.map((item) => {
            const copy = item[lang];
            const isAvailable =
              copy.status !== "Đã có nhà sưu tập" &&
              copy.status !== "Private Collection" &&
              copy.status !== "Lưu trữ phòng tranh" &&
              copy.status !== "Gallery Archive";
            return (
              <article
                key={item.id}
                role="button"
                tabIndex={0}
                onClick={() => openModal(item)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openModal(item);
                  }
                }}
                className="artwork-card group flex flex-col justify-between border border-outline-variant bg-surface p-gutter-md hover:border-accent transition-colors duration-state-change ease-state-change cursor-pointer h-full focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <div className="flex flex-col gap-gutter-md">
                  <div className="border border-accent p-gutter-xs bg-surface">
                    <div className="overflow-hidden aspect-[4/3] bg-surface-container-low">
                      <GalleryImage
                        src={item.image}
                        alt={copy.title}
                        className="artwork-card-img w-full h-full object-cover block"
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs">
                    <span className="font-label text-label-sm uppercase text-on-surface-variant">
                      {copy.categoryLabel}
                    </span>
                    <span className="font-label text-label-sm uppercase text-on-surface-variant tabular-nums">
                      {item.code}
                    </span>
                  </div>
                  <h2 className="font-headline text-headline-sm text-on-surface">
                    {copy.title}
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {copy.meta}
                  </p>
                  {copy.award && (
                    <div className="inline-flex items-center gap-1.5 text-on-surface border-l-2 border-accent pl-2.5 py-0.5">
                      <Award
                        className="w-[15px] h-[15px] text-on-surface shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-body text-body-sm">
                        {copy.award}
                      </span>
                    </div>
                  )}
                </div>

                <div className="pt-gutter-md mt-gutter-md border-t border-outline-variant flex items-center justify-between">
                  <span
                    className={`font-label text-label-sm uppercase ${
                      isAvailable ? "text-on-surface" : "text-on-surface-variant"
                    }`}
                  >
                    {copy.status}
                  </span>
                  <Maximize2
                    className="w-[17px] h-[17px] text-on-surface-variant group-hover:text-on-surface transition-colors"
                    aria-hidden="true"
                  />
                </div>
              </article>
            );
          })}
        </div>

        {/* Pagination Bar */}
        <nav
          aria-label="Catalog Pagination"
          className="mt-gutter-xl pt-gutter-lg border-t border-outline-variant flex flex-col sm:flex-row items-center justify-between gap-gutter-md"
        >
          <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
            {lang === "vi"
              ? `Hiển thị ${startIdx + 1}–${endIdx} trong ${total} tác phẩm`
              : `Showing ${startIdx + 1}–${endIdx} of ${total} works`}
          </p>

          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => goToPage(safePage - 1)}
              className="cat-tab inline-flex items-center gap-1.5 font-label text-label-sm uppercase px-gutter-md py-2.5 border border-outline-variant bg-surface text-on-surface-variant hover:border-accent hover:text-on-surface disabled:bg-surface-container-low disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t("Trước", "Prev")}</span>
            </button>

            <div className="flex items-center gap-gutter-xs">
              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                (pageNum) => {
                  const isCur = pageNum === safePage;
                  return (
                    <button
                      key={pageNum}
                      type="button"
                      aria-label={`${t("Trang", "Page")} ${pageNum}`}
                      aria-current={isCur ? "page" : undefined}
                      onClick={() => goToPage(pageNum)}
                      className={`cat-tab w-10 h-10 inline-flex items-center justify-center font-label text-label-sm border cursor-pointer ${
                        isCur
                          ? "is-active border-accent"
                          : "border-outline-variant bg-surface text-on-surface-variant hover:border-accent hover:text-on-surface"
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                }
              )}
            </div>

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => goToPage(safePage + 1)}
              className="cat-tab inline-flex items-center gap-1.5 font-label text-label-sm uppercase px-gutter-md py-2.5 border border-outline-variant bg-surface text-on-surface-variant hover:border-accent hover:text-on-surface disabled:bg-surface-container-low disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
            >
              <span>{t("Tiếp", "Next")}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </section>

      {/* Large Framed Artwork Detail Modal */}
      {selectedWork && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="catalog-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
          className={`fixed inset-0 z-50 bg-on-surface/45 flex items-center justify-center p-gutter-md md:p-gutter-xl gallery-modal-backdrop overflow-y-auto ${
            modalVisible ? "is-open" : ""
          }`}
        >
          <div
            style={{
              transform: modalVisible
                ? "translate3d(0, 0, 0) scale(1)"
                : "translate3d(0, 14px, 0) scale(0.95)",
              opacity: modalVisible ? 1 : 0,
              filter: modalVisible ? "blur(0px)" : "blur(2px)",
            }}
            className="bg-surface border border-accent max-w-4xl w-full p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg relative gallery-modal-card is-animating my-auto"
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label={t("Đóng chi tiết tác phẩm", "Close artwork details")}
              className="btn-atelier-icon absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 text-on-surface bg-surface/90 border border-outline-variant hover:border-accent cursor-pointer z-20"
            >
              <X className="w-5 h-5 text-on-surface" aria-hidden="true" />
            </button>

            {/* Top: Decorative Museum-Framed Artwork */}
            <div className="modal-museum-frame border border-accent p-gutter-sm md:p-gutter-md bg-surface">
              <div className="border border-outline-variant p-gutter-sm md:p-gutter-md bg-surface-container-low">
                <div className="overflow-hidden aspect-[16/10] bg-surface-container">
                  <GalleryImage
                    src={selectedWork.image}
                    alt={selectedWork[lang].title}
                    className="w-full h-full object-cover block"
                  />
                </div>
              </div>
            </div>

            {/* Bottom: Detailed Artwork Info, Provenance & Rights */}
            <div className="flex flex-col gap-gutter-lg gallery-modal-details">
              <div className="flex flex-col gap-gutter-xs border-b border-outline-variant pb-gutter-md">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    {selectedWork[lang].status}
                  </span>
                  <span className="font-label text-label-sm uppercase text-on-surface-variant tabular-nums">
                    {selectedWork.code}
                  </span>
                </div>
                <h3
                  id="catalog-modal-title"
                  className="font-headline italic text-headline-lg-mobile md:text-headline-lg text-on-surface"
                >
                  {selectedWork[lang].title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {selectedWork[lang].meta}
                </p>
                {selectedWork[lang].award && (
                  <div className="inline-flex items-center gap-1.5 text-on-surface border-l-2 border-accent pl-2.5 py-0.5 mt-1">
                    <Award
                      className="w-4 h-4 text-on-surface shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-body text-body-sm">
                      {selectedWork[lang].award}
                    </span>
                  </div>
                )}
                <p className="font-body text-body-md text-on-surface text-pretty pt-gutter-xs">
                  {selectedWork[lang].note}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    {t("Thông số & Xuất xứ", "Specifications & Provenance")}
                  </span>
                  <p className="font-body text-body-sm text-on-surface text-pretty">
                    {selectedWork[lang].provenance}
                  </p>
                </div>
                <div className="flex flex-col gap-gutter-xs border-l-2 border-accent pl-3">
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    {t("Quyền sở hữu & Bản quyền", "Ownership & Copyright")}
                  </span>
                  <p className="font-body text-body-sm text-on-surface text-pretty">
                    {selectedWork[lang].rights}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-gutter-md border-t border-outline-variant pt-gutter-md">
                <AtelierLink
                  href={`/contact?artwork=${encodeURIComponent(
                    `${selectedWork.code} — ${selectedWork[lang].title}`
                  )}`}
                  className="btn-atelier-primary inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary border border-primary px-8 py-3.5 rounded-none uppercase font-label text-label-lg hover:border-accent"
                >
                  <span
                    className="inline-block w-1.5 h-1.5 bg-accent rotate-45"
                    aria-hidden="true"
                  />
                  <span>{t("Gửi yêu cầu sở hữu", "Inquire to Acquire")}</span>
                </AtelierLink>

                <AtelierLink
                  href="/contact?topic=viewing"
                  className="inline-flex items-center justify-center gap-gutter-sm text-on-surface font-label text-label-lg uppercase hover:text-on-surface-variant"
                >
                  <span
                    className="inline-block w-1.5 h-1.5 bg-accent rotate-45"
                    aria-hidden="true"
                  />
                  <span>{t("Đặt lịch xem tranh", "Book Private Viewing")}</span>
                </AtelierLink>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
