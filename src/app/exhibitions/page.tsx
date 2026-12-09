"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  EXHIBITION_CAROUSEL_SLIDES,
  PAST_EXHIBITIONS,
  PastExhibitionArchive,
  UPCOMING_EVENTS,
} from "@/data/galleryData";
import { AtelierLink, AtelierLinkButton } from "@/components/AtelierLinkButton";
import { GalleryImage } from "@/components/GalleryImage";

type EventFilter = "all" | "exhibition" | "salon";

function formatDotDate(d: Date) {
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}.${mm}.${yyyy}`;
}

export default function ExhibitionsPage() {
  const { lang, t } = useLanguage();

  // Coverflow carousel state
  const [activeCarouselIdx, setActiveCarouselIdx] = useState(0);
  const activeCarouselIdxRef = useRef(0);
  const [wrappingSet, setWrappingSet] = useState<Set<number>>(new Set());
  const prevPositionsRef = useRef<number[]>([0, 1, 2, -2, -1]);
  const carouselTimerRef = useRef<number | null>(null);
  const isCarouselPausedRef = useRef(false);
  const wrapTimersRef = useRef<number[]>([]);

  // Featured dynamic exhibition date range
  const [featuredDateRange, setFeaturedDateRange] = useState(
    "09.01.2027 – 09.03.2027"
  );

  // Upcoming event filter
  const [eventFilter, setEventFilter] = useState<EventFilter>("all");

  // Modals state
  const [rsvpLabel, setRsvpLabel] = useState<string | null>(null);
  const [rsvpVisible, setRsvpVisible] = useState(false);
  const [rsvpSent, setRsvpSent] = useState(false);

  const [locationOpen, setLocationOpen] = useState(false);
  const [locationVisible, setLocationVisible] = useState(false);

  const [activeArchive, setActiveArchive] =
    useState<PastExhibitionArchive | null>(null);
  const [archiveVisible, setArchiveVisible] = useState(false);

  const modalTimersRef = useRef<number[]>([]);

  useEffect(() => {
    const now = new Date();
    const start = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      now.getDate()
    );
    const end = new Date(
      start.getFullYear(),
      start.getMonth() + 2,
      start.getDate()
    );
    const range = `${formatDotDate(start)} – ${formatDotDate(end)}`;
    const frameId = requestAnimationFrame(() => {
      setFeaturedDateRange(range);
    });
    return () => cancelAnimationFrame(frameId);
  }, []);

  const rotateCarousel = useCallback((nextRawIdx: number) => {
    const count = EXHIBITION_CAROUSEL_SLIDES.length;
    const normalized = ((nextRawIdx % count) + count) % count;

    const newPositions: number[] = [];
    const nextWrapping: number[] = [];

    for (let i = 0; i < count; i++) {
      const prevPos = prevPositionsRef.current[i] ?? 0;
      const rawDiff = (i - normalized + count) % count;
      const newPos = rawDiff <= 2 ? rawDiff : rawDiff - count;
      newPositions[i] = newPos;
      if (Math.abs(newPos - prevPos) > 2) {
        nextWrapping.push(i);
      }
    }

    prevPositionsRef.current = newPositions;
    activeCarouselIdxRef.current = normalized;

    if (nextWrapping.length > 0) {
      setWrappingSet((prev) => {
        const merged = new Set(prev);
        nextWrapping.forEach((idx) => merged.add(idx));
        return merged;
      });
      const timerId = window.setTimeout(() => {
        setWrappingSet((prev) => {
          const updated = new Set(prev);
          nextWrapping.forEach((idx) => updated.delete(idx));
          return updated;
        });
      }, 1100);
      wrapTimersRef.current.push(timerId);
    }

    setActiveCarouselIdx(normalized);
  }, []);

  const stopAutoRotate = useCallback(() => {
    if (carouselTimerRef.current !== null) {
      window.clearInterval(carouselTimerRef.current);
      carouselTimerRef.current = null;
    }
  }, []);

  const startAutoRotate = useCallback(() => {
    stopAutoRotate();
    carouselTimerRef.current = window.setInterval(() => {
      if (isCarouselPausedRef.current) return;
      rotateCarousel(activeCarouselIdxRef.current + 1);
    }, 4500);
  }, [rotateCarousel, stopAutoRotate]);

  const handleSelectCarouselSlide = (nextRawIdx: number) => {
    rotateCarousel(nextRawIdx);
    startAutoRotate();
  };

  useEffect(() => {
    startAutoRotate();
    const modalTimers = modalTimersRef;
    const wrapTimers = wrapTimersRef;
    return () => {
      stopAutoRotate();
      modalTimers.current.forEach((id) => window.clearTimeout(id));
      wrapTimers.current.forEach((id) => window.clearTimeout(id));
    };
  }, [startAutoRotate, stopAutoRotate]);

  const openRsvp = (label: string) => {
    setRsvpSent(false);
    setRsvpLabel(label);
    setRsvpVisible(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setRsvpVisible(true);
      });
    });
  };

  const closeRsvp = () => {
    setRsvpVisible(false);
    const id = window.setTimeout(() => setRsvpLabel(null), 500);
    modalTimersRef.current.push(id);
  };

  const openLocation = () => {
    setLocationOpen(true);
    setLocationVisible(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setLocationVisible(true);
      });
    });
  };

  const closeLocation = () => {
    setLocationVisible(false);
    const id = window.setTimeout(() => setLocationOpen(false), 500);
    modalTimersRef.current.push(id);
  };

  const openArchive = (entry: PastExhibitionArchive) => {
    setActiveArchive(entry);
    setArchiveVisible(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setArchiveVisible(true);
      });
    });
  };

  const closeArchive = () => {
    setArchiveVisible(false);
    const id = window.setTimeout(() => setActiveArchive(null), 500);
    modalTimersRef.current.push(id);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (rsvpLabel) closeRsvp();
        if (locationOpen) closeLocation();
        if (activeArchive) closeArchive();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [rsvpLabel, locationOpen, activeArchive]);

  const filteredEvents =
    eventFilter === "all"
      ? UPCOMING_EVENTS
      : UPCOMING_EVENTS.filter((ev) => ev.category === eventFilter);

  const count = EXHIBITION_CAROUSEL_SLIDES.length;

  return (
    <>
      {/* 2. Editorial Page Header + Current Featured Solo Exhibition */}
      <section className="pt-gutter-xl md:pt-section pb-section md:pb-section-lg px-gutter-lg md:px-page-margin max-w-7xl mx-auto flex flex-col gap-gutter-xl md:gap-16">
        <header className="flex flex-col items-center text-center gap-gutter-md max-w-2xl mx-auto">
          <h1 className="font-display italic text-display-lg-mobile md:text-display-lg text-on-surface text-balance title-painterly-accent title-painterly-accent-center">
            {t("Triển lãm & Sự kiện", "Exhibitions & Events")}
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            {t(
              "Lịch trình các cuộc trưng bày cá nhân, buổi trò chuyện chuyên đề và không gian thưởng lãm riêng tư tại Milan và Hà Nội.",
              "A curated calendar of solo presentations, artist dialogues, and private salon viewings across Milan and Hanoi."
            )}
          </p>
        </header>

        {/* Featured Current Exhibition */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center border-b border-outline-variant pb-section">
          <div
            className="lg:col-span-7 flex flex-col gap-gutter-md"
            onMouseEnter={() => {
              isCarouselPausedRef.current = true;
            }}
            onMouseLeave={() => {
              isCarouselPausedRef.current = false;
            }}
          >
            <div
              className="exhibition-carousel-stage"
              aria-label={t(
                "Thư viện ảnh triển lãm nổi bật",
                "Exhibition highlights gallery"
              )}
            >
              {EXHIBITION_CAROUSEL_SLIDES.map((slide, idx) => {
                const rawDiff = (idx - activeCarouselIdx + count) % count;
                const pos = rawDiff <= 2 ? rawDiff : rawDiff - count;
                const isWrapping = wrappingSet.has(idx);
                return (
                  <div
                    key={slide.src}
                    role={pos === 0 ? undefined : "button"}
                    tabIndex={pos === 0 ? -1 : 0}
                    aria-label={
                      pos === 0
                        ? undefined
                        : lang === "vi"
                          ? `Xem ảnh: ${slide.altVi}`
                          : `View slide: ${slide.altEn}`
                    }
                    data-pos={String(pos)}
                    onClick={() => {
                      if (pos !== 0) {
                        handleSelectCarouselSlide(idx);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (pos !== 0 && (e.key === "Enter" || e.key === " ")) {
                        e.preventDefault();
                        handleSelectCarouselSlide(idx);
                      }
                    }}
                    className={`exhibition-carousel-slide border border-accent p-gutter-xs bg-surface select-none ${
                      isWrapping ? "is-wrapping" : ""
                    }`}
                  >
                    <GalleryImage
                      src={slide.src}
                      alt={lang === "vi" ? slide.altVi : slide.altEn}
                      loading="eager"
                      className="w-full h-full object-cover block pointer-events-none select-none"
                    />
                  </div>
                );
              })}
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center justify-between gap-gutter-md pt-gutter-xs">
              <div className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() =>
                    handleSelectCarouselSlide(activeCarouselIdx - 1)
                  }
                  aria-label={t("Ảnh triển lãm trước", "Previous exhibition view")}
                  className="btn-atelier-icon inline-flex items-center justify-center w-9 h-9 border border-outline-variant text-on-surface hover:border-accent cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 text-on-surface" aria-hidden="true" />
                </button>
                <span className="font-label text-label-sm uppercase tabular-nums text-on-surface-variant px-1">
                  0{activeCarouselIdx + 1} / 0{count}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    handleSelectCarouselSlide(activeCarouselIdx + 1)
                  }
                  aria-label={t("Ảnh triển lãm tiếp theo", "Next exhibition view")}
                  className="btn-atelier-icon inline-flex items-center justify-center w-9 h-9 border border-outline-variant text-on-surface hover:border-accent cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4 text-on-surface" aria-hidden="true" />
                </button>
              </div>

              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label={t("Chọn ảnh triển lãm", "Select exhibition image")}
              >
                {EXHIBITION_CAROUSEL_SLIDES.map((slide, idx) => {
                  const isCurrent = idx === activeCarouselIdx;
                  return (
                    <button
                      key={slide.src}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={lang === "vi" ? slide.altVi : slide.altEn}
                      onClick={() => handleSelectCarouselSlide(idx)}
                      className={`h-1.5 transition-all duration-300 cursor-pointer ${
                        isCurrent
                          ? "w-7 bg-primary"
                          : "w-3 bg-outline-variant hover:bg-accent"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                {t(
                  "Sắp diễn ra · Triển lãm cá nhân",
                  "Upcoming · Solo Exhibition"
                )}
              </span>

              <h2 className="font-headline italic text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                {t(
                  "Ánh Sáng Tĩnh Lặng: Giữa Hà Nội & Milan",
                  "Quietude of Light: Between Hanoi & Milan"
                )}
              </h2>
            </div>

            <div className="flex flex-col gap-gutter-xs border-t border-outline-variant pt-gutter-md">
              <p className="font-body text-body-md text-on-surface tabular-nums">
                {featuredDateRange}
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Galleria di Brera Privata · Via Solferino 18, Milan
              </p>
            </div>

            <p className="font-body text-body-md text-on-surface text-pretty">
              {t(
                "Trưng bày mười hai bức sơn dầu khổ lớn và trung bình trên vải lanh thô, đối thoại giữa ánh nắng Bắc Bộ và kiến trúc tĩnh lặng vùng Lombardy.",
                "Presenting twelve large- and medium-format oil paintings on raw linen, tracing a quiet dialogue between northern Vietnamese daylight and Lombardy architecture."
              )}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-xs w-full">
              <button
                type="button"
                onClick={() =>
                  openRsvp(`Ánh Sáng Tĩnh Lặng — Milan (${featuredDateRange})`)
                }
                className="btn-atelier-primary w-full inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary border border-primary px-6 py-3.5 rounded-none uppercase font-label text-label-lg hover:border-accent cursor-pointer"
              >
                <span
                  className="inline-block w-1.5 h-1.5 bg-accent rotate-45"
                  aria-hidden="true"
                />
                <span>{t("Đặt vé", "Book Tickets")}</span>
              </button>

              <AtelierLinkButton
                onClick={openLocation}
                className="w-full inline-flex items-center justify-center gap-gutter-sm text-on-surface px-6 py-3.5 font-label text-label-lg uppercase hover:text-on-surface cursor-pointer"
              >
                <span
                  className="inline-block w-1.5 h-1.5 bg-accent rotate-45"
                  aria-hidden="true"
                />
                <span>{t("Xem vị trí", "View Location")}</span>
              </AtelierLinkButton>
            </div>
          </div>
        </article>
      </section>

      {/* 3. Upcoming Exhibitions & Salon Events (Filterable) */}
      <section className="pb-section md:pb-section-lg px-gutter-lg md:px-page-margin max-w-7xl mx-auto flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <h2 className="font-headline italic text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance title-painterly-accent">
            {t("Chương trình sắp tới", "Upcoming Programme")}
          </h2>

          {/* Category Filter Tabs */}
          <div
            className="flex flex-wrap items-center gap-gutter-lg border-b border-outline-variant pb-gutter-xs"
            role="tablist"
            aria-label="Event category filter"
          >
            {(
              [
                { key: "all", vi: "Tất cả", en: "All" },
                { key: "exhibition", vi: "Triển lãm", en: "Exhibitions" },
                {
                  key: "salon",
                  vi: "Trò chuyện & Salon",
                  en: "Talks & Salons",
                },
              ] as const
            ).map((tab) => {
              const active = eventFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setEventFilter(tab.key)}
                  className={`font-label text-label-sm uppercase border-b pb-1 transition-colors duration-state-change ease-state-change cursor-pointer ${
                    active
                      ? "text-on-surface border-accent"
                      : "text-on-surface-variant border-transparent hover:text-on-surface"
                  }`}
                >
                  <span>{lang === "vi" ? tab.vi : tab.en}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl items-stretch">
          {filteredEvents.map((ev) => {
            const copy = ev[lang];
            return (
              <article
                key={ev.id}
                className="flex flex-col justify-between gap-gutter-lg border border-outline-variant bg-surface p-gutter-lg h-full"
              >
                <div className="flex flex-col gap-gutter-md">
                  <div className="overflow-hidden aspect-[4/3] bg-surface-container-low">
                    <GalleryImage
                      src={ev.image}
                      alt={copy.alt}
                      className="w-full h-full object-cover block transition-transform duration-artwork-hover ease-artwork-hover hover:scale-[1.01]"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs">
                    <span className="font-label text-label-sm uppercase text-on-surface-variant">
                      {copy.label}
                    </span>
                    <span className="font-label text-label-sm uppercase text-on-surface tabular-nums">
                      {ev.date}
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    {copy.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    {copy.details}
                  </p>
                </div>

                <div className="pt-gutter-sm border-t border-outline-variant">
                  <AtelierLinkButton
                    onClick={() => openRsvp(ev.rsvpSubject)}
                    className="inline-flex items-center gap-gutter-sm text-on-surface font-label text-label-lg uppercase hover:text-on-surface-variant cursor-pointer"
                  >
                    <span
                      className="inline-block w-1.5 h-1.5 bg-accent rotate-45"
                      aria-hidden="true"
                    />
                    <span>{copy.cta}</span>
                  </AtelierLinkButton>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. Past Exhibitions Archive (Lưu trữ triển lãm) */}
      <section className="pb-section md:pb-section-lg px-gutter-lg md:px-page-margin max-w-7xl mx-auto flex flex-col gap-gutter-xl">
        <h2 className="font-headline italic text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance title-painterly-accent">
          {t("Lưu trữ triển lãm", "Exhibition Archive")}
        </h2>

        <div className="flex flex-col border-t border-accent">
          {PAST_EXHIBITIONS.map((item) => {
            const copy = item[lang];
            return (
              <div
                key={item.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:gap-gutter-lg py-gutter-lg border-b border-outline-variant items-center"
              >
                <span className="md:col-span-2 font-body text-body-sm text-on-surface-variant tabular-nums">
                  {item.year}
                </span>
                <h3 className="md:col-span-3 font-headline text-headline-sm text-on-surface">
                  {copy.title}
                </h3>
                <p className="md:col-span-4 font-body text-body-md text-on-surface-variant">
                  {item.venue}
                </p>
                <span className="md:col-span-1 font-label text-label-sm uppercase text-on-surface-variant">
                  {copy.type}
                </span>
                <div className="md:col-span-2 md:text-right">
                  <AtelierLinkButton
                    onClick={() => openArchive(item)}
                    className="inline-flex items-center gap-gutter-sm text-on-surface font-label text-label-lg uppercase hover:text-on-surface-variant cursor-pointer"
                  >
                    <span
                      className="inline-block w-1.5 h-1.5 bg-accent rotate-45"
                      aria-hidden="true"
                    />
                    <span>{t("Xem", "View")}</span>
                  </AtelierLinkButton>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Private Contact CTA Section (Liên hệ cá nhân) */}
      <section
        id="rsvp-cta"
        className="pb-section md:pb-section-lg px-gutter-lg md:px-page-margin max-w-4xl mx-auto text-center"
      >
        <div className="flex flex-col items-center gap-gutter-xl">
          <div className="flex flex-col items-center gap-gutter-sm">
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              {t("Liên hệ cá nhân", "Private Contact")}
            </span>
            <h2 className="font-display italic text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              {t(
                "Liên hệ tranh hoặc triển lãm riêng",
                "Inquire for works or private exhibition"
              )}
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-gutter-xl">
            <button
              type="button"
              onClick={() =>
                openRsvp(
                  "Liên hệ cá nhân — Tranh hoặc triển lãm riêng / Private Inquiry"
                )
              }
              className="btn-atelier-primary inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary border border-primary px-10 py-3.5 rounded-none uppercase font-label text-label-lg hover:border-accent cursor-pointer"
            >
              <span
                className="inline-block w-1.5 h-1.5 bg-accent rotate-45"
                aria-hidden="true"
              />
              <span>{t("Liên hệ", "Inquire")}</span>
            </button>

            <AtelierLink
              href="/"
              className="inline-flex items-center gap-gutter-sm text-on-surface font-label text-label-lg uppercase hover:text-on-surface-variant"
            >
              <span
                className="inline-block w-1.5 h-1.5 bg-accent rotate-45"
                aria-hidden="true"
              />
              <span>{t("Về trang chủ", "Return to Salon")}</span>
            </AtelierLink>
          </div>
        </div>
      </section>

      {/* Exhibition RSVP / Private Viewing Modal */}
      {rsvpLabel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="rsvp-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeRsvp();
          }}
          className={`fixed inset-0 z-50 bg-on-surface/40 flex items-center justify-center p-gutter-md gallery-modal-backdrop ${
            rsvpVisible ? "is-open" : ""
          }`}
        >
          <div
            style={{
              transform: rsvpVisible
                ? "translate3d(0, 0, 0) scale(1)"
                : "translate3d(0, 12px, 0) scale(0.96)",
              opacity: rsvpVisible ? 1 : 0,
            }}
            className="bg-surface border border-accent max-w-lg w-full p-gutter-lg md:p-gutter-xl relative flex flex-col gap-gutter-lg gallery-modal-card is-animating"
          >
            <button
              type="button"
              onClick={closeRsvp}
              aria-label={t("Đóng hộp thoại đăng ký", "Close RSVP dialog")}
              className="btn-atelier-icon absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 text-on-surface border border-transparent hover:border-accent cursor-pointer"
            >
              <X className="w-5 h-5 text-on-surface" aria-hidden="true" />
            </button>

            <div className="flex flex-col gap-gutter-sm pr-8">
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                {rsvpLabel}
              </span>
              <h3
                id="rsvp-title"
                className="font-headline text-headline-md text-on-surface"
              >
                {t(
                  "Đăng ký tham dự & Xem riêng",
                  "Exhibition RSVP & Private Viewing"
                )}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {t(
                  "Vui lòng để lại thông tin để phòng tranh xác nhận lịch hẹn và gửi thư mời chính thức.",
                  "Please share your details so the gallery can confirm your appointment and send a formal invitation."
                )}
              </p>
            </div>

            {!rsvpSent ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setRsvpSent(true);
                }}
                className="flex flex-col gap-gutter-md"
              >
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    {t("Họ và tên", "Full Name")}
                  </span>
                  <input
                    type="text"
                    required
                    className="bg-surface border border-outline-variant focus:border-accent focus:outline-none font-body text-body-md text-on-surface px-gutter-md py-gutter-sm rounded-none"
                  />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    Email
                  </span>
                  <input
                    type="email"
                    required
                    className="bg-surface border border-outline-variant focus:border-accent focus:outline-none font-body text-body-md text-on-surface px-gutter-md py-gutter-sm rounded-none"
                  />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    {t("Ngày dự kiến / Ghi chú", "Preferred Date / Notes")}
                  </span>
                  <textarea
                    rows={3}
                    className="bg-surface border border-outline-variant focus:border-accent focus:outline-none font-body text-body-md text-on-surface px-gutter-md py-gutter-sm rounded-none"
                  />
                </label>
                <button
                  type="submit"
                  className="btn-atelier-primary inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary border border-primary px-8 py-3.5 rounded-none uppercase font-label text-label-lg hover:border-accent cursor-pointer"
                >
                  <span
                    className="inline-block w-1.5 h-1.5 bg-accent rotate-45"
                    aria-hidden="true"
                  />
                  <span>{t("Xác nhận đăng ký", "Confirm RSVP")}</span>
                </button>
              </form>
            ) : (
              <p className="font-body text-body-md text-on-surface border-t border-outline-variant pt-gutter-md">
                {t(
                  "Thư đăng ký đã được ghi nhận. Phòng tranh sẽ gửi xác nhận trong vòng 24 giờ.",
                  "Your request has been received. The gallery will confirm within 24 hours."
                )}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Exhibition Location Modal */}
      {locationOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="location-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLocation();
          }}
          className={`fixed inset-0 z-50 bg-on-surface/40 flex items-center justify-center p-gutter-md gallery-modal-backdrop ${
            locationVisible ? "is-open" : ""
          }`}
        >
          <div
            style={{
              transform: locationVisible
                ? "translate3d(0, 0, 0) scale(1)"
                : "translate3d(0, 12px, 0) scale(0.96)",
              opacity: locationVisible ? 1 : 0,
            }}
            className="bg-surface border border-accent max-w-lg w-full p-gutter-lg md:p-gutter-xl relative flex flex-col gap-gutter-lg gallery-modal-card is-animating"
          >
            <button
              type="button"
              onClick={closeLocation}
              aria-label={t("Đóng hộp thoại vị trí", "Close location dialog")}
              className="btn-atelier-icon absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 text-on-surface border border-transparent hover:border-accent cursor-pointer"
            >
              <X className="w-5 h-5 text-on-surface" aria-hidden="true" />
            </button>

            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                {t("Địa điểm tổ chức", "Exhibition Venue")}
              </span>
              <h3
                id="location-title"
                className="font-headline text-headline-md text-on-surface"
              >
                Galleria di Brera Privata
              </h3>
              <p className="font-body text-body-md text-on-surface">
                {t(
                  "Via Solferino 18, 20121 Milano MI, Ý",
                  "Via Solferino 18, 20121 Milano MI, Italy"
                )}
              </p>
            </div>

            <div className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-md">
              <p className="font-body text-body-sm text-on-surface-variant">
                {t(
                  "Giờ mở cửa: Thứ Ba – Chủ Nhật · 10:00 – 19:00",
                  "Opening Hours: Tuesday – Sunday · 10:00 – 19:00"
                )}
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                {t(
                  "Ga gần nhất: Moscova (M2) · Lanza (M2)",
                  "Nearest Metro: Moscova (M2) · Lanza (M2)"
                )}
              </p>
            </div>

            <a
              href="https://maps.google.com/?q=Via+Solferino+18+Milano"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-atelier-primary inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary border border-primary px-8 py-3.5 rounded-none uppercase font-label text-label-lg hover:border-accent"
            >
              <span
                className="inline-block w-1.5 h-1.5 bg-accent rotate-45"
                aria-hidden="true"
              />
              <span>{t("Mở bản đồ chỉ đường", "Open in Maps")}</span>
            </a>
          </div>
        </div>
      )}

      {/* Archive Bento Grid Gallery Modal */}
      {activeArchive && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="archive-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeArchive();
          }}
          className={`fixed inset-0 z-50 bg-on-surface/40 flex items-center justify-center p-gutter-md md:p-gutter-xl gallery-modal-backdrop overflow-y-auto ${
            archiveVisible ? "is-open" : ""
          }`}
        >
          <div
            style={{
              transform: archiveVisible
                ? "translate3d(0, 0, 0) scale(1)"
                : "translate3d(0, 12px, 0) scale(0.96)",
              opacity: archiveVisible ? 1 : 0,
            }}
            className="bg-surface border border-accent max-w-6xl w-full p-gutter-lg md:p-gutter-xl relative flex flex-col gap-gutter-lg gallery-modal-card is-animating my-auto"
          >
            <button
              type="button"
              onClick={closeArchive}
              aria-label={t("Đóng tư liệu triển lãm", "Close archive gallery")}
              className="btn-atelier-icon absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 text-on-surface border border-transparent hover:border-accent cursor-pointer z-10"
            >
              <X className="w-5 h-5 text-on-surface" aria-hidden="true" />
            </button>

            <div className="flex flex-col gap-gutter-xs pr-10">
              <span className="font-label text-label-sm uppercase text-on-surface-variant tabular-nums">
                {activeArchive.meta}
              </span>
              <h3
                id="archive-modal-title"
                className="font-headline italic text-headline-md text-on-surface"
              >
                {activeArchive[lang].title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {activeArchive[lang].desc}
              </p>
            </div>

            {/* 6-Photo Exhibition Scene Bento Grid */}
            <div className="grid grid-cols-2 md:grid-cols-12 gap-gutter-md">
              <div className="col-span-2 md:col-span-6 md:row-span-2 overflow-hidden bg-surface-container-low border border-outline-variant aspect-[4/3] md:aspect-auto md:min-h-[340px]">
                <GalleryImage
                  src={activeArchive.images[0]}
                  alt={`${activeArchive[lang].title} — 1`}
                  className="w-full h-full object-cover block"
                />
              </div>
              <div className="col-span-1 md:col-span-3 overflow-hidden bg-surface-container-low border border-outline-variant aspect-[4/3]">
                <GalleryImage
                  src={activeArchive.images[1]}
                  alt={`${activeArchive[lang].title} — 2`}
                  className="w-full h-full object-cover block"
                />
              </div>
              <div className="col-span-1 md:col-span-3 overflow-hidden bg-surface-container-low border border-outline-variant aspect-[4/3]">
                <GalleryImage
                  src={activeArchive.images[2]}
                  alt={`${activeArchive[lang].title} — 3`}
                  className="w-full h-full object-cover block"
                />
              </div>
              <div className="col-span-2 md:col-span-6 overflow-hidden bg-surface-container-low border border-outline-variant aspect-[16/9]">
                <GalleryImage
                  src={activeArchive.images[3]}
                  alt={`${activeArchive[lang].title} — 4`}
                  className="w-full h-full object-cover block"
                />
              </div>
              <div className="col-span-1 md:col-span-5 overflow-hidden bg-surface-container-low border border-outline-variant aspect-[16/10]">
                <GalleryImage
                  src={activeArchive.images[4]}
                  alt={`${activeArchive[lang].title} — 5`}
                  className="w-full h-full object-cover block"
                />
              </div>
              <div className="col-span-1 md:col-span-7 overflow-hidden bg-surface-container-low border border-outline-variant aspect-[16/10]">
                <GalleryImage
                  src={activeArchive.images[5]}
                  alt={`${activeArchive[lang].title} — 6`}
                  className="w-full h-full object-cover block"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
