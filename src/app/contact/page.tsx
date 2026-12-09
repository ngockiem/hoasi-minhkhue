"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { AtelierLink } from "@/components/AtelierLinkButton";
import { GalleryImage } from "@/components/GalleryImage";

type TopicKey = "acquire" | "viewing" | "press";
type LocationKey = "milan" | "hanoi" | "online";

const TOPICS: { key: TopicKey; vi: string; en: string }[] = [
  { key: "acquire", vi: "Sở hữu tác phẩm", en: "Acquire Artwork" },
  { key: "viewing", vi: "Hẹn xem tranh riêng", en: "Private Viewing" },
  { key: "press", vi: "Triển lãm & Báo chí", en: "Exhibitions & Press" },
];

const LOCATIONS: {
  value: LocationKey;
  titleVi: string;
  titleEn: string;
  subVi: string;
  subEn: string;
}[] = [
  {
    value: "milan",
    titleVi: "Milan — Galleria di Brera Privata",
    titleEn: "Milan — Galleria di Brera Privata",
    subVi: "Via Solferino 18 · Tiếp đón riêng theo lịch hẹn",
    subEn: "Via Solferino 18 · Private viewing by appointment",
  },
  {
    value: "hanoi",
    titleVi: "Hà Nội — Atelier Hoàng Thành",
    titleEn: "Hanoi — Hoàng Thành Atelier",
    subVi: "28 Phan Đình Phùng · Xưởng vẽ & phòng tranh",
    subEn: "28 Phan Đình Phùng · Studio & private salon",
  },
  {
    value: "online",
    titleVi: "Tư vấn trực tuyến & Hồ sơ PDF",
    titleEn: "Online Consultation & Dossier",
    subVi: "Gửi danh mục tác phẩm & trao đổi qua video",
    subEn: "Digital artwork dossier & video appointment",
  },
];

export default function ContactPage() {
  const { lang, t } = useLanguage();
  const [topic, setTopic] = useState<TopicKey>("acquire");
  const [location, setLocation] = useState<LocationKey>("milan");
  const [menuOpen, setMenuOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [formSent, setFormSent] = useState(false);
  const selectWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const artworkParam = params.get("artwork");
    const topicParam = params.get("topic");

    const frameId = requestAnimationFrame(() => {
      if (topicParam === "viewing") {
        setTopic("viewing");
      } else if (topicParam === "press") {
        setTopic("press");
      }
      if (artworkParam) {
        setTopic("acquire");
        setMessage(
          lang === "vi"
            ? `Xin gửi cho tôi hồ sơ chi tiết và thông tin sở hữu cho tác phẩm: ${artworkParam}.`
            : `Please share the detailed dossier and acquisition information for: ${artworkParam}.`
        );
      }
    });

    return () => cancelAnimationFrame(frameId);
  }, [lang]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (
        selectWrapperRef.current &&
        !selectWrapperRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const currentLoc =
    LOCATIONS.find((l) => l.value === location) ?? LOCATIONS[0];

  return (
    <>
      {/* 2. Centered Editorial Page Header */}
      <section className="pt-gutter-xl md:pt-section pb-gutter-xl md:pb-16 px-gutter-lg md:px-page-margin max-w-7xl mx-auto">
        <header className="flex flex-col items-center text-center gap-gutter-md max-w-2xl mx-auto">
          <h1 className="font-display italic text-display-lg-mobile md:text-display-lg text-on-surface text-balance title-painterly-accent title-painterly-accent-center">
            {t("Liên hệ & Thưởng lãm riêng", "Contact & Private Viewings")}
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            {t(
              "Trao đổi trực tiếp về sở hữu tác phẩm gốc, đặt lịch thăm xưởng vẽ hoặc hợp tác triển lãm tại Milan và Hà Nội.",
              "Inquire about available original works, private studio appointments, or curatorial collaborations in Milan and Hanoi."
            )}
          </p>
        </header>
      </section>

      {/* 3. Inquiry Form & Direct Studio Channels */}
      <section className="pb-section md:pb-section-lg px-gutter-lg md:px-page-margin max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start border-b border-outline-variant pb-section">
          {/* Left: Direct Inquiry Form (7 cols) */}
          <div className="lg:col-span-7 border border-accent bg-surface p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                {t("Thư trao đổi", "Direct Inquiry")}
              </span>
              <h2 className="font-headline italic text-headline-md text-on-surface">
                {t("Gửi lời nhắn tới phòng tranh", "Write to the Studio")}
              </h2>
            </div>

            {/* Topic Selector */}
            <div
              className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm w-full"
              role="group"
              aria-label="Inquiry topic"
            >
              {TOPICS.map((item) => {
                const isActive = topic === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setTopic(item.key)}
                    className={`topic-btn w-full inline-flex items-center justify-center text-center font-label text-label-sm uppercase px-gutter-sm py-3 border cursor-pointer ${
                      isActive
                        ? "is-active border-accent"
                        : "border-outline-variant bg-surface text-on-surface-variant hover:border-accent hover:text-on-surface"
                    }`}
                  >
                    <span>{lang === "vi" ? item.vi : item.en}</span>
                  </button>
                );
              })}
            </div>

            {!formSent ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setFormSent(true);
                }}
                className="flex flex-col gap-gutter-md"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm uppercase text-on-surface-variant">
                      {t("Họ và tên", "Full Name")}
                    </span>
                    <input
                      type="text"
                      required
                      className="atelier-field font-body text-body-md text-on-surface px-4 py-3"
                    />
                  </label>
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm uppercase text-on-surface-variant">
                      Email
                    </span>
                    <input
                      type="email"
                      required
                      className="atelier-field font-body text-body-md text-on-surface px-4 py-3"
                    />
                  </label>
                </div>

                {/* Custom Editorial Location Dropdown */}
                <div className="flex flex-col gap-gutter-xs">
                  <span
                    id="location-label"
                    className="font-label text-label-sm uppercase text-on-surface-variant"
                  >
                    {t("Không gian mong muốn", "Preferred Location")}
                  </span>
                  <div ref={selectWrapperRef} className="relative">
                    <button
                      type="button"
                      aria-haspopup="listbox"
                      aria-expanded={menuOpen}
                      aria-labelledby="location-label location-trigger-text"
                      onClick={(e) => {
                        e.stopPropagation();
                        setMenuOpen((prev) => !prev);
                      }}
                      className={`atelier-field w-full flex items-center justify-between gap-gutter-md px-4 py-3 text-left cursor-pointer ${
                        menuOpen ? "is-open" : ""
                      }`}
                    >
                      <span className="flex flex-col">
                        <span
                          id="location-trigger-text"
                          className="font-body text-body-md text-on-surface"
                        >
                          {lang === "vi"
                            ? currentLoc.titleVi
                            : currentLoc.titleEn}
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant">
                          {lang === "vi" ? currentLoc.subVi : currentLoc.subEn}
                        </span>
                      </span>
                      <ChevronDown
                        className="w-5 h-5 text-on-surface-variant transition-transform duration-200 shrink-0"
                        style={{
                          transform: menuOpen ? "rotate(180deg)" : "rotate(0deg)",
                        }}
                        aria-hidden="true"
                      />
                    </button>

                    {menuOpen && (
                      <ul
                        role="listbox"
                        aria-labelledby="location-label"
                        className="atelier-select-menu absolute left-0 right-0 top-full mt-1.5 z-30 py-1.5 divide-y divide-outline-variant/60"
                      >
                        {LOCATIONS.map((opt) => {
                          const isSel = opt.value === location;
                          return (
                            <li
                              key={opt.value}
                              role="option"
                              aria-selected={isSel}
                              onClick={() => {
                                setLocation(opt.value);
                                setMenuOpen(false);
                              }}
                              className={`flex items-center justify-between gap-gutter-md px-4 py-3 hover:bg-surface-container-low cursor-pointer transition-colors duration-150 ${
                                isSel ? "bg-surface-container-low/70" : ""
                              }`}
                            >
                              <span className="flex flex-col">
                                <span className="font-body text-body-md text-on-surface">
                                  {lang === "vi" ? opt.titleVi : opt.titleEn}
                                </span>
                                <span className="font-body text-body-sm text-on-surface-variant">
                                  {lang === "vi" ? opt.subVi : opt.subEn}
                                </span>
                              </span>
                              <Check
                                className={`option-check w-[18px] h-[18px] shrink-0 ${
                                  isSel ? "opacity-100" : "opacity-0"
                                }`}
                                aria-hidden="true"
                              />
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                </div>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    {t("Nội dung trao đổi", "Message")}
                  </span>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="atelier-field font-body text-body-md text-on-surface px-4 py-3"
                  />
                </label>

                <button
                  type="submit"
                  className="btn-atelier-send w-full mt-gutter-xs inline-flex items-center justify-between px-6 py-4 text-on-primary uppercase font-label text-label-lg cursor-pointer"
                >
                  <span className="inline-flex items-center gap-gutter-sm">
                    <span
                      className="send-diamond inline-block w-2 h-2 border border-accent rotate-45"
                      aria-hidden="true"
                    />
                    <span>{t("Gửi lời nhắn", "Send Message")}</span>
                  </span>
                  <ArrowRight
                    className="send-arrow w-[18px] h-[18px] text-surface"
                    aria-hidden="true"
                  />
                </button>
              </form>
            ) : (
              <p className="font-body text-body-md text-on-surface border-t border-outline-variant pt-gutter-md">
                {t(
                  "Thư của quý khách đã được chuyển tới phòng tranh. Chúng tôi sẽ phản hồi trong vòng 24 giờ.",
                  "Your message has been received by the studio. We will respond within 24 hours."
                )}
              </p>
            )}
          </div>

          {/* Right: Direct Contact Details (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-xl pt-gutter-sm">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                {t("Kênh liên hệ trực tiếp", "Direct Channels")}
              </span>
              <h2 className="font-headline italic text-headline-md text-on-surface">
                {t(
                  "Trao đổi cùng quản lý phòng tranh",
                  "Gallery Representation"
                )}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {t(
                  "Mọi yêu cầu về hồ sơ tác phẩm, chứng nhận bản gốc, vận chuyển bảo tàng quốc tế và lịch hẹn riêng đều được tiếp nhận trực tiếp.",
                  "All inquiries regarding artwork dossiers, signed certificates of authenticity, museum-grade shipping, and private viewings are handled directly."
                )}
              </p>
            </div>

            <div className="flex flex-col border-t border-accent">
              <div className="py-gutter-md border-b border-outline-variant flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-on-surface-variant">
                  {t("Sở hữu & Đặt hẹn", "Acquisitions & Viewings")}
                </span>
                <a
                  href="mailto:contact@atelierminhkhue.com"
                  className="font-headline text-headline-sm text-on-surface hover:text-on-surface-variant transition-colors duration-state-change ease-state-change"
                >
                  contact@atelierminhkhue.com
                </a>
              </div>

              <div className="py-gutter-md border-b border-outline-variant flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-on-surface-variant">
                  {t("Giám tuyển & Báo chí", "Curatorial & Press")}
                </span>
                <a
                  href="mailto:salon@atelierminhkhue.com"
                  className="font-headline text-headline-sm text-on-surface hover:text-on-surface-variant transition-colors duration-state-change ease-state-change"
                >
                  salon@atelierminhkhue.com
                </a>
              </div>

              <div className="py-gutter-md border-b border-outline-variant flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-on-surface-variant">
                  Instagram
                </span>
                <a
                  href="https://instagram.com/atelierminhkhue"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-headline text-headline-sm text-on-surface hover:text-on-surface-variant transition-colors duration-state-change ease-state-change"
                >
                  @atelierminhkhue
                </a>
              </div>

              <div className="py-gutter-md border-b border-outline-variant flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-on-surface-variant">
                  {t("Thời gian phản hồi", "Response Time")}
                </span>
                <p className="font-body text-body-md text-on-surface">
                  {t(
                    "Thứ Hai – Thứ Bảy · Phản hồi trong vòng 24 giờ",
                    "Monday – Saturday · Within 24 hours"
                  )}
                </p>
              </div>
            </div>

            <div className="pt-gutter-xs">
              <AtelierLink
                href="/works"
                className="inline-flex items-center gap-gutter-sm text-on-surface font-label text-label-lg uppercase hover:text-on-surface-variant"
              >
                <span
                  className="inline-block w-1.5 h-1.5 bg-accent rotate-45"
                  aria-hidden="true"
                />
                <span>
                  {t("Xem danh mục tác phẩm", "Browse Selected Works")}
                </span>
              </AtelierLink>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Two Private Spaces: Milan & Hanoi */}
      <section className="pb-section md:pb-section-lg px-gutter-lg md:px-page-margin max-w-7xl mx-auto flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <h2 className="font-headline italic text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance title-painterly-accent">
            {t("Không gian tiếp đón riêng tư", "Private Viewing Spaces")}
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant max-w-md text-pretty">
            {t(
              "Họa sĩ không thường xuyên có mặt; vui lòng đặt lịch hẹn nếu muốn gặp riêng. Các trao đổi về triển lãm hay bản quyền tác phẩm sẽ do người đại diện ủy quyền tiếp đón.",
              "The artist is not always present in person; please book ahead for private meetings. Exhibition and licensing matters are handled by an authorized representative."
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
          {/* Milan Space */}
          <article className="flex flex-col justify-between gap-gutter-lg border border-outline-variant bg-surface p-gutter-lg h-full">
            <div className="flex flex-col gap-gutter-md">
              <div className="overflow-hidden aspect-[4/3] bg-surface-container-low">
                <GalleryImage
                  src="/images/milan-brera-private-salon@2x.webp"
                  alt={t(
                    "Lối vào Galleria di Brera Privata tại Milan",
                    "Galleria di Brera Privata viewing room in Milan"
                  )}
                  className="w-full h-full object-cover block"
                />
              </div>
              <span className="font-label text-label-sm uppercase text-on-surface-variant pt-gutter-xs">
                Milan · Italia
              </span>
              <h3 className="font-headline text-headline-sm text-on-surface">
                Galleria di Brera Privata
              </h3>
              <p className="font-body text-body-md text-on-surface">
                {t(
                  "Via Solferino 18, 20121 Milano MI, Ý",
                  "Via Solferino 18, 20121 Milano MI, Italy"
                )}
              </p>
              <p className="font-body text-body-sm text-on-surface-variant text-balance">
                {t(
                  "Thứ Ba – Chủ Nhật · 10:00 – 19:00 (Theo lịch hẹn)",
                  "Tuesday – Sunday · 10:00 – 19:00 (By appointment)"
                )}
              </p>
              <div className="border-l-2 border-accent pl-3 flex flex-col gap-0.5">
                <p className="font-body text-body-md font-medium text-on-surface">
                  Elena Conti
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {t(
                    "– Đại diện ủy quyền (triển lãm & bản quyền)",
                    "– Authorized Representative (exhibitions & licensing)"
                  )}
                </p>
              </div>
            </div>
            <div className="pt-gutter-sm border-t border-outline-variant">
              <AtelierLink
                href="https://maps.google.com/?q=Via+Solferino+18+Milano"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-sm text-on-surface font-label text-label-lg uppercase hover:text-on-surface-variant"
              >
                <span
                  className="inline-block w-1.5 h-1.5 bg-accent rotate-45"
                  aria-hidden="true"
                />
                <span>{t("Mở bản đồ Milan", "Open Milan Map")}</span>
              </AtelierLink>
            </div>
          </article>

          {/* Hanoi Space */}
          <article className="flex flex-col justify-between gap-gutter-lg border border-outline-variant bg-surface p-gutter-lg h-full">
            <div className="flex flex-col gap-gutter-md">
              <div className="overflow-hidden aspect-[4/3] bg-surface-container-low">
                <GalleryImage
                  src="/images/hanoi-hoang-thanh-atelier@2x.webp"
                  alt={t(
                    "Phòng xem tranh riêng tại Atelier Hà Nội",
                    "Private viewing room at Atelier Hoàng Thành in Hanoi"
                  )}
                  className="w-full h-full object-cover block"
                />
              </div>
              <span className="font-label text-label-sm uppercase text-on-surface-variant pt-gutter-xs">
                {t("Hà Nội · Việt Nam", "Hanoi · Vietnam")}
              </span>
              <h3 className="font-headline text-headline-sm text-on-surface">
                Atelier Hoàng Thành
              </h3>
              <p className="font-body text-body-md text-on-surface">
                {t(
                  "28 Phan Đình Phùng, Ba Đình, Hà Nội",
                  "28 Phan Đình Phùng, Ba Đình, Hanoi"
                )}
              </p>
              <p className="font-body text-body-sm text-on-surface-variant text-balance">
                {t(
                  "Thứ Hai – Thứ Bảy · 09:30 – 17:30 (Theo lịch hẹn)",
                  "Monday – Saturday · 09:30 – 17:30 (By appointment)"
                )}
              </p>
              <div className="border-l-2 border-accent pl-3 flex flex-col gap-0.5">
                <p className="font-body text-body-md font-medium text-on-surface">
                  {t("Cô Hoàng Thanh", "Ms. Hoàng Thanh")}
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {t(
                    "– Đại diện ủy quyền (xưởng vẽ & bản quyền)",
                    "– Authorized Representative (studio & licensing)"
                  )}
                </p>
              </div>
            </div>
            <div className="pt-gutter-sm border-t border-outline-variant">
              <AtelierLink
                href="https://maps.google.com/?q=28+Phan+Dinh+Phung+Hanoi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-sm text-on-surface font-label text-label-lg uppercase hover:text-on-surface-variant"
              >
                <span
                  className="inline-block w-1.5 h-1.5 bg-accent rotate-45"
                  aria-hidden="true"
                />
                <span>{t("Mở bản đồ Hà Nội", "Open Hanoi Map")}</span>
              </AtelierLink>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
