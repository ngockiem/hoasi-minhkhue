"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  HERO_SLIDE_IDS,
  HOMEPAGE_ARTWORKS,
  HomepageWorkItem,
} from "@/data/galleryData";
import { AtelierLink, AtelierLinkButton } from "@/components/AtelierLinkButton";
import { GalleryImage } from "@/components/GalleryImage";

interface BentoLayoutItem {
  id: string;
  articleClass: string;
  mediaBoxClass: string;
}

const BENTO_WORKS: BentoLayoutItem[] = [
  {
    id: "work-1",
    articleClass:
      "group cursor-pointer flex flex-col gap-gutter-md lg:col-span-5 lg:row-span-2 h-full focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent",
    mediaBoxClass:
      "relative overflow-hidden bg-surface-container-low aspect-[3/4] lg:aspect-auto lg:flex-1",
  },
  {
    id: "work-2",
    articleClass:
      "group cursor-pointer flex flex-col gap-gutter-md lg:col-span-4 h-full focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent",
    mediaBoxClass:
      "relative overflow-hidden bg-surface-container-low aspect-square lg:aspect-auto lg:h-[270px]",
  },
  {
    id: "work-6",
    articleClass:
      "group cursor-pointer flex flex-col gap-gutter-md lg:col-span-3 h-full focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent",
    mediaBoxClass:
      "relative overflow-hidden bg-surface-container-low aspect-[3/4] lg:aspect-auto lg:h-[270px]",
  },
  {
    id: "work-4",
    articleClass:
      "group cursor-pointer flex flex-col gap-gutter-md lg:col-span-3 h-full focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent",
    mediaBoxClass:
      "relative overflow-hidden bg-surface-container-low aspect-[3/4] lg:aspect-auto lg:h-[270px]",
  },
  {
    id: "work-3",
    articleClass:
      "group cursor-pointer flex flex-col gap-gutter-md lg:col-span-4 h-full focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent",
    mediaBoxClass:
      "relative overflow-hidden bg-surface-container-low aspect-[3/4] lg:aspect-auto lg:h-[270px]",
  },
  {
    id: "work-5",
    articleClass:
      "group cursor-pointer flex flex-col gap-gutter-md md:col-span-2 lg:col-span-7 h-full focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent",
    mediaBoxClass:
      "relative overflow-hidden bg-surface-container-low aspect-[16/10] lg:aspect-auto lg:h-[340px]",
  },
  {
    id: "work-7",
    articleClass:
      "group cursor-pointer flex flex-col gap-gutter-md md:col-span-2 lg:col-span-5 h-full focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent",
    mediaBoxClass:
      "relative overflow-hidden bg-surface-container-low aspect-[4/3] lg:aspect-auto lg:h-[340px]",
  },
];

export default function HomePage() {
  const { lang, t } = useLanguage();

  // Hero cross-dissolve state
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeLayer, setActiveLayer] = useState<"a" | "b">("a");
  const [layerASlideIdx, setLayerASlideIdx] = useState(0);
  const [layerBSlideIdx, setLayerBSlideIdx] = useState(0);
  const [captionSlideIdx, setCaptionSlideIdx] = useState(0);
  const [captionFading, setCaptionFading] = useState(false);
  const [glazing, setGlazing] = useState(false);
  const isSlidingRef = useRef(false);
  const slideTimersRef = useRef<number[]>([]);

  // Modals state
  const [activeArtwork, setActiveArtwork] = useState<HomepageWorkItem | null>(null);
  const [artworkModalVisible, setArtworkModalVisible] = useState(false);

  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryVisible, setInquiryVisible] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);
  const modalTimersRef = useRef<number[]>([]);

  const clearTimers = (ref: React.MutableRefObject<number[]>) => {
    ref.current.forEach((id) => window.clearTimeout(id));
    ref.current = [];
  };

  useEffect(() => {
    const slideTimers = slideTimersRef;
    const modalTimers = modalTimersRef;
    return () => {
      clearTimers(slideTimers);
      clearTimers(modalTimers);
    };
  }, []);

  const goToSlide = (nextRawIdx: number) => {
    if (isSlidingRef.current) return;
    isSlidingRef.current = true;

    const total = HERO_SLIDE_IDS.length;
    const targetIdx = ((nextRawIdx % total) + total) % total;
    const incomingLayer = activeLayer === "a" ? "b" : "a";

    if (incomingLayer === "a") {
      setLayerASlideIdx(targetIdx);
    } else {
      setLayerBSlideIdx(targetIdx);
    }

    setSlideIdx(targetIdx);
    setGlazing(true);
    setCaptionFading(true);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setActiveLayer(incomingLayer);
      });
    });

    const midTimer = window.setTimeout(() => {
      setCaptionSlideIdx(targetIdx);
      setCaptionFading(false);
      setGlazing(false);
    }, 550);

    const endTimer = window.setTimeout(() => {
      isSlidingRef.current = false;
    }, 1250);

    slideTimersRef.current.push(midTimer, endTimer);
  };

  const openArtworkModal = (artworkId: string) => {
    const item = HOMEPAGE_ARTWORKS[artworkId];
    if (!item) return;
    clearTimers(modalTimersRef);
    setActiveArtwork(item);
    setArtworkModalVisible(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setArtworkModalVisible(true);
      });
    });
  };

  const closeArtworkModal = () => {
    setArtworkModalVisible(false);
    const tId = window.setTimeout(() => {
      setActiveArtwork(null);
    }, 500);
    modalTimersRef.current.push(tId);
  };

  const openInquiryModal = () => {
    clearTimers(modalTimersRef);
    setInquirySent(false);
    setInquiryOpen(true);
    setInquiryVisible(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setInquiryVisible(true);
      });
    });
  };

  const closeInquiryModal = () => {
    setInquiryVisible(false);
    const tId = window.setTimeout(() => {
      setInquiryOpen(false);
    }, 500);
    modalTimersRef.current.push(tId);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (activeArtwork) closeArtworkModal();
        if (inquiryOpen) closeInquiryModal();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeArtwork, inquiryOpen]);

  const currentHeroId = HERO_SLIDE_IDS[captionSlideIdx];
  const currentHeroItem = HOMEPAGE_ARTWORKS[currentHeroId];
  const currentHeroCopy = currentHeroItem[lang];

  const layerAItem = HOMEPAGE_ARTWORKS[HERO_SLIDE_IDS[layerASlideIdx]];
  const layerBItem = HOMEPAGE_ARTWORKS[HERO_SLIDE_IDS[layerBSlideIdx]];

  return (
    <>
      {/* 2. Full-Bleed Hero Featured Slide with Slow Painterly Oil-Glaze Cross-Dissolve */}
      <section className="pt-gutter-lg md:pt-gutter-xl pb-section md:pb-section-lg px-gutter-lg md:px-page-margin max-w-7xl mx-auto">
        <figure className="flex flex-col gap-gutter-lg">
          <div className="relative overflow-hidden border border-accent p-gutter-xs bg-surface">
            <div className="relative overflow-hidden aspect-[16/9] bg-surface-container-low">
              <img
                src={layerAItem.image}
                alt={layerAItem[lang].title}
                aria-hidden={activeLayer !== "a"}
                style={{ zIndex: activeLayer === "a" ? 2 : 1 }}
                className={`absolute inset-0 w-full h-full object-cover block painterly-slide-img ${
                  activeLayer === "a" ? "is-active" : "is-entering"
                }`}
              />
              <img
                src={layerBItem.image}
                alt={layerBItem[lang].title}
                aria-hidden={activeLayer !== "b"}
                style={{ zIndex: activeLayer === "b" ? 2 : 1 }}
                className={`absolute inset-0 w-full h-full object-cover block painterly-slide-img ${
                  activeLayer === "b" ? "is-active" : "is-entering"
                }`}
              />
              <div
                className={`painterly-glaze-veil pointer-events-none absolute inset-0 z-10 ${
                  glazing ? "is-glowing" : ""
                }`}
                aria-hidden="true"
              />
            </div>
          </div>

          <figcaption className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md pt-gutter-xs">
            <div className="flex flex-col gap-gutter-xs">
              <h1
                style={{
                  transition: "opacity 500ms ease-in-out",
                  opacity: captionFading ? 0.25 : 1,
                }}
                className="font-display italic text-display-lg-mobile md:text-display-lg text-on-surface text-balance title-painterly-accent"
              >
                {currentHeroCopy.title}
              </h1>
              <p
                style={{
                  transition: "opacity 500ms ease-in-out",
                  opacity: captionFading ? 0.25 : 1,
                }}
                className="font-body text-body-md text-on-surface-variant"
              >
                {currentHeroCopy.meta}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-xl self-start md:self-end">
              {/* Slide Controls */}
              <div
                className="flex items-center gap-gutter-md"
                aria-label="Slide navigation"
              >
                <button
                  type="button"
                  onClick={() => goToSlide(slideIdx - 1)}
                  aria-label={t(
                    "Tác phẩm tiêu biểu trước",
                    "Previous featured artwork"
                  )}
                  className="btn-atelier-icon inline-flex items-center justify-center w-9 h-9 border border-outline-variant text-on-surface hover:border-accent cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 text-on-surface" aria-hidden="true" />
                </button>
                <span className="font-label text-label-sm uppercase tabular-nums text-on-surface-variant">
                  0{slideIdx + 1} / 0{HERO_SLIDE_IDS.length}
                </span>
                <button
                  type="button"
                  onClick={() => goToSlide(slideIdx + 1)}
                  aria-label={t(
                    "Tác phẩm tiêu biểu tiếp theo",
                    "Next featured artwork"
                  )}
                  className="btn-atelier-icon inline-flex items-center justify-center w-9 h-9 border border-outline-variant text-on-surface hover:border-accent cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4 text-on-surface" aria-hidden="true" />
                </button>
              </div>

              <AtelierLinkButton
                onClick={() => openArtworkModal(HERO_SLIDE_IDS[slideIdx])}
                className="inline-flex items-center gap-gutter-sm text-on-surface pb-0.5 font-label text-label-lg uppercase transition-colors duration-state-change ease-state-change hover:text-on-surface-variant focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent cursor-pointer"
              >
                <span
                  className="inline-block w-1.5 h-1.5 bg-accent rotate-45"
                  aria-hidden="true"
                />
                <span>{t("Xem tác phẩm", "View Work")}</span>
              </AtelierLinkButton>
            </div>
          </figcaption>
        </figure>
      </section>

      {/* 3. Selected Works (Tác phẩm chọn lọc) */}
      <section
        id="works"
        className="pb-section md:pb-section-lg px-gutter-lg md:px-page-margin max-w-7xl mx-auto"
      >
        <div className="mb-gutter-xl md:mb-16">
          <h2 className="font-headline italic text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance title-painterly-accent">
            {t("Tác phẩm chọn lọc", "Selected Works")}
          </h2>
        </div>

        {/* Curated 7-Work Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-xl items-stretch">
          {BENTO_WORKS.map((slot) => {
            const work = HOMEPAGE_ARTWORKS[slot.id];
            const copy = work[lang];
            return (
              <article
                key={slot.id}
                role="button"
                tabIndex={0}
                onClick={() => openArtworkModal(slot.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openArtworkModal(slot.id);
                  }
                }}
                className={slot.articleClass}
              >
                <div className={slot.mediaBoxClass}>
                  <GalleryImage
                    src={work.image}
                    alt={copy.title}
                    className="w-full h-full object-cover transition-transform duration-artwork-hover ease-artwork-hover group-hover:scale-[1.01]"
                  />
                  <div className="absolute inset-0 bg-surface/25 opacity-0 transition-opacity duration-artwork-hover ease-artwork-hover group-hover:opacity-100 flex items-center justify-center">
                    <span className="font-label text-label-sm uppercase bg-surface/95 text-on-surface px-gutter-md py-gutter-sm border border-accent">
                      {t("Xem chi tiết", "View Details")}
                    </span>
                  </div>
                </div>
                <header className="flex flex-col gap-gutter-xs shrink-0">
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    {copy.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {copy.meta}
                  </p>
                </header>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. About Snippet (Về họa sĩ) — No background box or frame */}
      <section
        id="about"
        className="pb-section md:pb-section-lg px-gutter-lg md:px-page-margin max-w-5xl mx-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center">
          <div className="md:col-span-5">
            <GalleryImage
              src="/images/artist-minh-khue-studio-portrait@2x.webp"
              alt={t(
                "Họa sĩ Trần Minh Khuê tại xưởng vẽ",
                "Artist Trần Minh Khuê in her studio"
              )}
              className="w-full max-w-xs mx-auto md:mx-0 aspect-[3/4] object-cover block"
            />
          </div>

          <div className="md:col-span-7 flex flex-col gap-gutter-lg">
            <h2 className="font-headline italic text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance title-painterly-accent">
              {t("Về họa sĩ", "About the Artist")}
            </h2>

            <p className="font-body text-body-lg text-on-surface text-pretty max-w-prose">
              {t(
                "Trần Minh Khuê (sinh năm 1988) sống và sáng tác giữa Hà Nội và Milan. Thực hành hội họa của cô tập trung vào sự giao thoa giữa ánh sáng tự nhiên, chất liệu khoáng thô và không gian tĩnh lặng. Mỗi tác phẩm là một lời mời bước chậm lại để cảm nhận nhịp thở của thời gian trên bề mặt vải lanh.",
                "Trần Minh Khuê (b. 1988) works between Hanoi and Milan. Her painting practice explores the quiet dialogue between natural northern light, raw mineral pigments, and architectural stillness. Each canvas invites the viewer to pause and experience time settling across unprimed linen."
              )}
            </p>
          </div>
        </div>
      </section>

      {/* 5. Contact / Acquisition CTA Section */}
      <section
        id="contact"
        className="pb-section md:pb-section-lg px-gutter-lg md:px-page-margin max-w-4xl mx-auto text-center"
      >
        <div className="flex flex-col items-center gap-gutter-xl">
          <h2 className="font-display italic text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            {t("Quan tâm đến một tác phẩm?", "Interested in a piece?")}
          </h2>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-gutter-xl">
            <button
              type="button"
              onClick={openInquiryModal}
              className="btn-atelier-primary inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary border border-primary px-10 py-3.5 rounded-none uppercase font-label text-label-lg hover:bg-primary-hover hover:border-accent focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent cursor-pointer"
            >
              <span
                className="inline-block w-1.5 h-1.5 bg-accent rotate-45"
                aria-hidden="true"
              />
              <span>{t("Liên hệ", "Inquire")}</span>
            </button>

            <AtelierLink
              href="/works"
              className="inline-flex items-center gap-gutter-sm text-on-surface pb-0.5 font-label text-label-lg uppercase transition-colors duration-state-change ease-state-change hover:text-on-surface-variant"
            >
              <span
                className="inline-block w-1.5 h-1.5 bg-accent rotate-45"
                aria-hidden="true"
              />
              <span>{t("Xem tất cả tác phẩm", "Browse All Works")}</span>
            </AtelierLink>
          </div>
        </div>
      </section>

      {/* Artwork Detail & Acquisition Modal */}
      {activeArtwork && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeArtworkModal();
          }}
          className={`fixed inset-0 z-50 bg-on-surface/40 flex items-center justify-center p-gutter-md md:p-page-margin gallery-modal-backdrop ${
            artworkModalVisible ? "is-open" : ""
          }`}
        >
          <div
            style={{
              transform: artworkModalVisible
                ? "translate3d(0, 0, 0) scale(1)"
                : "translate3d(0, 14px, 0) scale(0.95)",
              opacity: artworkModalVisible ? 1 : 0,
              filter: artworkModalVisible ? "blur(0px)" : "blur(2px)",
            }}
            className="bg-surface border border-accent max-w-3xl w-full p-gutter-lg md:p-gutter-xl grid grid-cols-1 md:grid-cols-2 gap-gutter-xl relative gallery-modal-card is-animating"
          >
            <button
              type="button"
              onClick={closeArtworkModal}
              aria-label={t("Đóng chi tiết tác phẩm", "Close artwork details")}
              className="btn-atelier-icon absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 text-on-surface border border-transparent hover:border-accent cursor-pointer z-10"
            >
              <X className="w-5 h-5 text-on-surface" aria-hidden="true" />
            </button>

            <div className="bg-surface-container-low">
              <GalleryImage
                src={activeArtwork.image}
                alt={activeArtwork[lang].title}
                className="w-full aspect-[4/5] object-cover block"
              />
            </div>

            <div className="flex flex-col justify-between gap-gutter-lg pt-gutter-md md:pt-0 gallery-modal-details">
              <div className="flex flex-col gap-gutter-md">
                <span className="font-label text-label-sm uppercase text-on-surface-variant">
                  {activeArtwork[lang].status}
                </span>
                <h3
                  id="modal-title"
                  className="font-headline text-headline-lg-mobile md:text-headline-md text-on-surface"
                >
                  {activeArtwork[lang].title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {activeArtwork[lang].meta}
                </p>
                <p className="font-body text-body-md text-on-surface text-pretty">
                  {activeArtwork[lang].note}
                </p>
              </div>

              <div className="flex flex-col gap-gutter-md border-t border-outline-variant pt-gutter-lg">
                <AtelierLink
                  href={`/contact?artwork=${encodeURIComponent(
                    activeArtwork[lang].title
                  )}`}
                  className="btn-atelier-primary inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary border border-primary px-8 py-3.5 rounded-none uppercase font-label text-label-lg hover:border-accent"
                >
                  <span
                    className="inline-block w-1.5 h-1.5 bg-accent rotate-45"
                    aria-hidden="true"
                  />
                  <span>{t("Gửi yêu cầu sở hữu", "Inquire to Acquire")}</span>
                </AtelierLink>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Inquiry Modal */}
      {inquiryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeInquiryModal();
          }}
          className={`fixed inset-0 z-50 bg-on-surface/40 flex items-center justify-center p-gutter-md gallery-modal-backdrop ${
            inquiryVisible ? "is-open" : ""
          }`}
        >
          <div
            style={{
              transform: inquiryVisible
                ? "translate3d(0, 0, 0) scale(1)"
                : "translate3d(0, 12px, 0) scale(0.96)",
              opacity: inquiryVisible ? 1 : 0,
            }}
            className="bg-surface border border-accent max-w-lg w-full p-gutter-lg md:p-gutter-xl relative flex flex-col gap-gutter-lg gallery-modal-card is-animating"
          >
            <button
              type="button"
              onClick={closeInquiryModal}
              aria-label={t("Đóng hộp thoại liên hệ", "Close inquiry dialog")}
              className="btn-atelier-icon absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 text-on-surface border border-transparent hover:border-accent cursor-pointer"
            >
              <X className="w-5 h-5 text-on-surface" aria-hidden="true" />
            </button>

            <div className="flex flex-col gap-gutter-sm">
              <h3
                id="inquiry-title"
                className="font-headline text-headline-md text-on-surface"
              >
                {t("Liên hệ phòng tranh", "Private Gallery Inquiry")}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {t(
                  "Vui lòng để lại thông tin để nhận hồ sơ tác phẩm, bảng giá và lịch hẹn xem tranh trực tiếp.",
                  "Leave your details to receive the artwork dossier, pricing, or to arrange a private viewing."
                )}
              </p>
            </div>

            {!inquirySent ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setInquirySent(true);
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
                    {t(
                      "Tác phẩm quan tâm / Lời nhắn",
                      "Artwork of Interest / Message"
                    )}
                  </span>
                  <textarea
                    rows={3}
                    required
                    className="bg-surface border border-outline-variant focus:border-accent focus:outline-none font-body text-body-md text-on-surface px-gutter-md py-gutter-sm rounded-none"
                  />
                </label>
                <button
                  type="submit"
                  className="btn-atelier-primary mt-gutter-sm inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary border border-primary px-8 py-3.5 rounded-none uppercase font-label text-label-lg hover:border-accent cursor-pointer"
                >
                  <span
                    className="inline-block w-1.5 h-1.5 bg-accent rotate-45"
                    aria-hidden="true"
                  />
                  <span>{t("Gửi yêu cầu", "Send Inquiry")}</span>
                </button>
              </form>
            ) : (
              <p className="font-body text-body-md text-on-surface border-t border-outline-variant pt-gutter-md">
                {t(
                  "Cảm ơn quý khách. Phòng tranh sẽ phản hồi trong vòng 24 giờ.",
                  "Thank you. The studio will respond within 24 hours."
                )}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
