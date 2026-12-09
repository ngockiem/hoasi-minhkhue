"use client";

import React, { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { AtelierLink } from "@/components/AtelierLinkButton";
import { GalleryImage } from "@/components/GalleryImage";

export default function AboutPage() {
  const { t } = useLanguage();
  const [studioModalOpen, setStudioModalOpen] = useState(false);
  const [studioModalVisible, setStudioModalVisible] = useState(false);
  const [studioSent, setStudioSent] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

  const openStudioModal = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setStudioSent(false);
    setStudioModalOpen(true);
    setStudioModalVisible(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setStudioModalVisible(true);
      });
    });
  };

  const closeStudioModal = () => {
    setStudioModalVisible(false);
    closeTimerRef.current = window.setTimeout(() => {
      setStudioModalOpen(false);
      closeTimerRef.current = null;
    }, 500);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && studioModalOpen) {
        closeStudioModal();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, [studioModalOpen]);

  return (
    <>
      {/* 2. Editorial Artist Portrait & Biography */}
      <section className="pt-gutter-xl md:pt-section pb-section md:pb-section-lg px-gutter-lg md:px-page-margin max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-16 items-center border-b border-outline-variant pb-section">
          {/* Left: Editorial Portrait */}
          <div className="lg:col-span-5">
            <div className="border border-accent p-gutter-xs bg-surface max-w-md mx-auto lg:max-w-none">
              <div className="overflow-hidden aspect-[3/4] bg-surface-container-low">
                <GalleryImage
                  src="/images/artist-minh-khue-editorial-portrait@2x.webp"
                  alt={t(
                    "Chân dung họa sĩ Trần Minh Khuê",
                    "Portrait of artist Trần Minh Khuê"
                  )}
                  loading="eager"
                  className="w-full h-full object-cover block"
                />
              </div>
            </div>
          </div>

          {/* Right: Artist Statement & Biography */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                {t(
                  "Trần Minh Khuê · Hà Nội & Milan",
                  "Trần Minh Khuê · Hanoi & Milan"
                )}
              </span>

              <h1 className="font-display italic text-display-lg-mobile md:text-display-lg text-on-surface text-balance title-painterly-accent">
                {t("Họa sĩ & Thực hành hội họa", "The Artist & Her Practice")}
              </h1>
            </div>

            <blockquote className="font-headline italic text-headline-md text-on-surface text-pretty border-l border-accent pl-gutter-lg">
              {t(
                "“Ánh sáng không chỉ chiếu rọi bề mặt vật thể; nó lắng đọng lại trong từng thớ vải lanh như ký ức của thời gian.”",
                "“Light does not merely illuminate form; it settles into the weave of raw linen like the quiet memory of time.”"
              )}
            </blockquote>

            <div className="flex flex-col gap-gutter-md max-w-prose">
              <p className="font-body text-body-lg text-on-surface text-pretty">
                {t(
                  "Sinh năm 1988 tại Hà Nội, Trần Minh Khuê theo học hội họa giá vẽ trước khi hoàn tất chương trình cao học tại Học viện Mỹ thuật Brera (Milan). Hai thập kỷ sống giữa nhịp thở phương Đông và kiến trúc cổ điển châu Âu đã định hình nên ngôn ngữ sơn dầu điềm tĩnh, giàu chất liệu của cô.",
                  "Born in Hanoi in 1988, Trần Minh Khuê trained in classical easel painting before completing her graduate studies at the Brera Academy of Fine Arts in Milan. Living between eastern daylight and European stone architecture shaped her poised, tactile oil painting vocabulary."
                )}
              </p>

              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {t(
                  "Thay vì dùng toan pha sẵn công nghiệp, cô tự nghiền bột khoáng thiên nhiên kết hợp dầu lanh ép lạnh, vẽ nhiều lớp láng mỏng đan xen mảng đắp nổi trên vải lanh Bỉ thô. Mỗi bức tranh là một cuộc đối thoại lặng lẽ giữa con người, cảnh sắc đời thường và chiều sâu không gian.",
                  "Working with hand-ground mineral earth pigments, cold-pressed linseed oil, and unprimed Belgian linen, she layers translucent glazes beside sculptural impasto passages—capturing fleeting human presence and quiet everyday architecture."
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-xs w-full">
              <button
                type="button"
                onClick={openStudioModal}
                className="btn-atelier-primary w-full inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary border border-primary px-6 py-3.5 rounded-none uppercase font-label text-label-lg hover:border-accent cursor-pointer"
              >
                <span
                  className="inline-block w-1.5 h-1.5 bg-accent rotate-45"
                  aria-hidden="true"
                />
                <span>{t("Liên hệ xưởng vẽ", "Studio Inquiry")}</span>
              </button>

              <AtelierLink
                href="/exhibitions"
                className="w-full inline-flex items-center justify-center gap-gutter-sm text-on-surface px-6 py-3.5 font-label text-label-lg uppercase hover:text-on-surface-variant"
              >
                <span
                  className="inline-block w-1.5 h-1.5 bg-accent rotate-45"
                  aria-hidden="true"
                />
                <span>{t("Xem triển lãm", "View Exhibitions")}</span>
              </AtelierLink>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Two Studios, One Practice (Xưởng vẽ & Chất liệu) */}
      <section className="pb-section md:pb-section-lg px-gutter-lg md:px-page-margin max-w-7xl mx-auto flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <h2 className="font-headline italic text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance title-painterly-accent">
            {t("Giữa hai xưởng vẽ & chất liệu", "Two Studios & Material Craft")}
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant max-w-md text-pretty">
            {t(
              "Nhịp sống sáng tác luân chuyển giữa ánh sáng phương Bắc tại Milan và sắc nắng nhiệt đới Hà Nội.",
              "A painting rhythm shared between Milan’s cool northern studio light and Hanoi’s warm morning courtyards."
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          {/* Large Studio Feature (7 cols) */}
          <article className="lg:col-span-7 flex flex-col gap-gutter-md h-full">
            <div className="border border-accent p-gutter-xs bg-surface flex-1 flex">
              <div className="overflow-hidden bg-surface-container-low w-full aspect-[16/10] lg:aspect-auto">
                <GalleryImage
                  src="/images/artist-milan-brera-teaching@2x.webp"
                  alt={t(
                    "Họa sĩ Trần Minh Khuê hướng dẫn học trò thử nghiệm sắc độ đất nung tại xưởng vẽ Brera, Milan",
                    "Trần Minh Khuê mixing warm earth pigment glazes at the Brera studio in Milan"
                  )}
                  className="w-full h-full object-cover object-[68%_center] block"
                />
              </div>
            </div>
            <header className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-sm text-on-surface">
                {t("Xưởng vẽ Brera, Milan", "Brera Studio, Milan")}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                {t(
                  "Nơi hoàn thiện các bức sơn dầu khổ lớn, thử nghiệm sắc độ đất nung, hoàng thổ và ánh sáng phương Bắc.",
                  "Where large-scale oil canvases take shape through hand-mixed umber, ochre, and northern window light."
                )}
              </p>
            </header>
          </article>

          {/* Right Column: Hanoi Sketching + Raw Materials (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-xl justify-between h-full">
            <article className="flex flex-col gap-gutter-md">
              <div className="overflow-hidden bg-surface-container-low aspect-[4/3] border border-outline-variant">
                <GalleryImage
                  src="/images/artist-hanoi-cafe-sketching@2x.webp"
                  alt={t(
                    "Họa sĩ ký họa buổi sớm từ ban công quán cà phê nhìn xuống phố Hà Nội",
                    "Sketching early morning street life from a quiet balcony in Hanoi"
                  )}
                  className="w-full h-full object-cover block"
                />
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {t(
                    "Ký họa buổi sớm tại Hà Nội",
                    "Morning Studies in Hanoi"
                  )}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  {t(
                    "Những trang phác thảo trực họa bằng than chì ghi lại nhịp sinh hoạt bình dị trước khi lên toan lớn.",
                    "Plein-air charcoal studies capturing quiet street rhythms and morning light before studio translation."
                  )}
                </p>
              </header>
            </article>

            <article className="flex flex-col gap-gutter-md">
              <div className="overflow-hidden bg-surface-container-low aspect-[4/3] border border-outline-variant">
                <GalleryImage
                  src="/images/artist-studio-pigments-materials@2x.webp"
                  alt={t(
                    "Bột khoáng thiên nhiên, dầu lanh và vải lanh Bỉ tại xưởng vẽ",
                    "Raw earth mineral pigments, cold-pressed oil, and Belgian linen"
                  )}
                  className="w-full h-full object-cover block"
                />
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {t(
                    "Khoáng thô & Vải lanh Bỉ",
                    "Mineral Pigments & Belgian Linen"
                  )}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  {t(
                    "Bột màu tự nhiên giữ nguyên độ lì mộc mạc, giúp bề mặt tranh biến đổi tinh tế theo ánh sáng trong ngày.",
                    "Unvarnished earth pigments preserve a matte, breathing surface that shifts subtly with daylight."
                  )}
                </p>
              </header>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Curriculum Vitae: Education, Residencies & Collections */}
      <section className="pb-section md:pb-section-lg px-gutter-lg md:px-page-margin max-w-7xl mx-auto flex flex-col gap-gutter-xl">
        <h2 className="font-headline italic text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance title-painterly-accent">
          {t("Hành trình & Bộ sưu tập", "Curriculum & Collections")}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
          {/* Column 1: Education & Residencies */}
          <div className="flex flex-col border-t border-accent">
            <div className="py-gutter-md border-b border-outline-variant">
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                {t("Đào tạo & Lưu trú sáng tác", "Education & Residencies")}
              </span>
            </div>

            <div className="grid grid-cols-12 gap-gutter-md py-gutter-lg border-b border-outline-variant items-baseline">
              <span className="col-span-3 font-body text-body-sm text-on-surface-variant tabular-nums">
                2016 – 2018
              </span>
              <div className="col-span-9 flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Accademia di Belle Arti di Brera
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {t(
                    "Cao học Hội họa & Vật liệu cổ điển · Milan, Ý",
                    "MFA in Painting & Classical Materials · Milan, Italy"
                  )}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-gutter-md py-gutter-lg border-b border-outline-variant items-baseline">
              <span className="col-span-3 font-body text-body-sm text-on-surface-variant tabular-nums">
                2014
              </span>
              <div className="col-span-9 flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Cité Internationale des Arts
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {t(
                    "Chương trình lưu trú họa sĩ trẻ · Paris, Pháp",
                    "Artist Residency Fellowship · Paris, France"
                  )}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-gutter-md py-gutter-lg border-b border-outline-variant items-baseline">
              <span className="col-span-3 font-body text-body-sm text-on-surface-variant tabular-nums">
                2007 – 2012
              </span>
              <div className="col-span-9 flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {t(
                    "Đại học Mỹ thuật Việt Nam",
                    "Vietnam University of Fine Arts"
                  )}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {t(
                    "Cử nhân Khoa Hội họa · Hà Nội, Việt Nam",
                    "BFA in Oil Painting · Hanoi, Vietnam"
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Column 2: Collections & Publications */}
          <div className="flex flex-col border-t border-accent">
            <div className="py-gutter-md border-b border-outline-variant">
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                {t("Bộ sưu tập & Ấn phẩm", "Collections & Monographs")}
              </span>
            </div>

            <div className="grid grid-cols-12 gap-gutter-md py-gutter-lg border-b border-outline-variant items-baseline">
              <span className="col-span-3 font-body text-body-sm text-on-surface-variant tabular-nums">
                2025
              </span>
              <div className="col-span-9 flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {t(
                    "Chuyên khảo: Ánh Sáng Trên Toan Lanh",
                    "Monograph: Light on Raw Linen"
                  )}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {t(
                    "Ấn bản giới hạn 300 cuốn song ngữ Việt – Anh · Milan",
                    "Limited bilingual edition of 300 copies · Milan"
                  )}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-gutter-md py-gutter-lg border-b border-outline-variant items-baseline">
              <span className="col-span-3 font-body text-body-sm text-on-surface-variant tabular-nums">
                2021 – 2025
              </span>
              <div className="col-span-9 flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {t(
                    "Bộ sưu tập tư nhân quốc tế",
                    "Private International Collections"
                  )}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Milan, Paris, Zurich, Singapore &amp; Hà Nội
                </p>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-gutter-md py-gutter-lg border-b border-outline-variant items-baseline">
              <span className="col-span-3 font-body text-body-sm text-on-surface-variant tabular-nums">
                2019
              </span>
              <div className="col-span-9 flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-on-surface">
                  Fondazione Arte Contemporanea
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {t(
                    "Giải thưởng Tác phẩm Chất liệu Tự nhiên · Lombardia",
                    "Natural Pigment & Material Prize · Lombardy"
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Studio Visit & Private Contact CTA */}
      <section
        id="studio-contact"
        className="pb-section md:pb-section-lg px-gutter-lg md:px-page-margin max-w-4xl mx-auto text-center"
      >
        <div className="flex flex-col items-center gap-gutter-xl">
          <div className="flex flex-col items-center gap-gutter-sm">
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              {t("Hẹn gặp xưởng vẽ", "Studio Appointments")}
            </span>
            <h2 className="font-display italic text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              {t(
                "Đặt lịch thăm xưởng hoặc trao đổi riêng",
                "Arrange a studio visit or private dialogue"
              )}
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-gutter-xl">
            <button
              type="button"
              onClick={openStudioModal}
              className="btn-atelier-primary inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary border border-primary px-10 py-3.5 rounded-none uppercase font-label text-label-lg hover:border-accent cursor-pointer"
            >
              <span
                className="inline-block w-1.5 h-1.5 bg-accent rotate-45"
                aria-hidden="true"
              />
              <span>{t("Gửi lời nhắn", "Send Message")}</span>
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

      {/* Studio Visit & Inquiry Modal */}
      {studioModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="studio-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeStudioModal();
          }}
          className={`fixed inset-0 z-50 bg-on-surface/40 flex items-center justify-center p-gutter-md gallery-modal-backdrop ${
            studioModalVisible ? "is-open" : ""
          }`}
        >
          <div
            style={{
              transform: studioModalVisible
                ? "translate3d(0, 0, 0) scale(1)"
                : "translate3d(0, 12px, 0) scale(0.96)",
              opacity: studioModalVisible ? 1 : 0,
            }}
            className="bg-surface border border-accent max-w-lg w-full p-gutter-lg md:p-gutter-xl relative flex flex-col gap-gutter-lg gallery-modal-card is-animating"
          >
            <button
              type="button"
              onClick={closeStudioModal}
              aria-label={t(
                "Đóng hộp thoại xưởng vẽ",
                "Close studio inquiry dialog"
              )}
              className="btn-atelier-icon absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 text-on-surface border border-transparent hover:border-accent cursor-pointer"
            >
              <X className="w-5 h-5 text-on-surface" aria-hidden="true" />
            </button>

            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                Atelier Minh Khuê · Milan &amp; Hà Nội
              </span>
              <h3
                id="studio-modal-title"
                className="font-headline text-headline-md text-on-surface"
              >
                {t("Liên hệ xưởng vẽ", "Studio Visit & Inquiry")}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {t(
                  "Để lại thông tin nếu quý khách muốn đặt lịch thăm xưởng tại Milan hoặc Hà Nội, hoặc trao đổi về tác phẩm đặt riêng.",
                  "Leave a note to arrange a private studio visit in Milan or Hanoi, or to discuss a commissioned work."
                )}
              </p>
            </div>

            {!studioSent ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setStudioSent(true);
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
                    {t("Lời nhắn / Thành phố", "Message / Preferred Studio")}
                  </span>
                  <textarea
                    rows={3}
                    required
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
                  <span>{t("Gửi lời nhắn", "Send Inquiry")}</span>
                </button>
              </form>
            ) : (
              <p className="font-body text-body-md text-on-surface border-t border-outline-variant pt-gutter-md">
                {t(
                  "Cảm ơn quý khách. Xưởng vẽ sẽ phản hồi trong vòng 24 giờ.",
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
