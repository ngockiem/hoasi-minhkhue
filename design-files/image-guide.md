# Hướng dẫn gắn ảnh Web & Chuẩn Retina @2x (Atelier Minh Khuê)

Tài liệu này tổng hợp toàn bộ **60 hình ảnh** sử dụng trên 5 trang của website **Atelier Minh Khuê**, đã được xuất riêng ở chuẩn **Retina `@2x`** (gấp đôi kích thước hiển thị thực tế trên web để hiển thị sắc nét nhất trên màn hình Apple Retina / iPhone / iPad / MacBook).

- **Thư mục chứa ảnh xuất `@2x`:** `export-images-2x/`
- **Quy ước đặt tên:** Tiếng Anh, nối bằng dấu gạch ngang `-` và hậu tố `@2x` (không dấu, không khoảng trắng, không ký tự đặc biệt để đường dẫn web không bao giờ bị lỗi).
- **Định dạng khi đưa lên web:** Bạn chỉ cần chuyển đổi các file trong `export-images-2x/` sang đuôi `.webp` và giữ nguyên **Tên ảnh (Base Name)** bên dưới.

---

## 1. Cách gắn ảnh `.webp` chuẩn Retina trên Web

### Gắn thẻ `<img>` (khuyên dùng cho ảnh tác phẩm, chân dung, triển lãm)
Nếu dùng trực tiếp file `@2x.webp` (để trình duyệt tự thu gọn về kích thước khung 1x cho nét căng trên Apple Retina):

```html
<img
  src="/images/hanoi-old-quarter-sunlight@2x.webp"
  alt="Nắng Sớm Phố Cổ"
  loading="lazy"
  decoding="async"
  class="w-full h-full object-cover"
/>
```

Nếu bạn có thêm bản `1x` (ví dụ thu nhỏ 50%) và muốn dùng `srcset`:

```html
<img
  src="/images/hanoi-old-quarter-sunlight.webp"
  srcset="/images/hanoi-old-quarter-sunlight.webp 1x, /images/hanoi-old-quarter-sunlight@2x.webp 2x"
  alt="Nắng Sớm Phố Cổ"
/>
```

### Gắn ảnh nền giấy lanh (Background CSS)
```css
.gallery-canvas-bg {
  background-image:
    linear-gradient(rgba(253, 251, 247, 0.55), rgba(253, 251, 247, 0.55)),
    url('/images/gallery-linen-texture@2x.webp');
  background-size: 360px 360px;
  background-repeat: repeat;
}
```

---

## 2. Bảng danh sách Tên ảnh & Vị trí gắn trên Web

> **Lưu ý:** Cột **Tên ảnh (chưa gồm đuôi)** là tên chuẩn để bạn gắn vào code sau khi đổi đuôi sang `.webp` (ví dụ: `hanoi-old-quarter-sunlight@2x.webp`).

| STT | Tên ảnh (chưa gồm đuôi) | Kích thước @2x | Kích thước Web (1x) | Vị trí gắn trên Web | Tên file gốc hiện tại |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | `exhibition-archive-2018-photo-01@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Lưu trữ 2018 - ảnh 01), Tác phẩm (AMK-AR-21) | `arc18_1.jpg` |
| 2 | `exhibition-archive-2018-photo-02@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Lưu trữ 2018 - ảnh 02) | `arc18_2.jpg` |
| 3 | `exhibition-archive-2018-photo-03@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Lưu trữ 2018 - ảnh 03) | `arc18_3.jpg` |
| 4 | `exhibition-archive-2018-photo-04@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Lưu trữ 2018 - ảnh 04) | `arc18_4.jpg` |
| 5 | `exhibition-archive-2018-photo-05@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Lưu trữ 2018 - ảnh 05) | `arc18_5.jpg` |
| 6 | `exhibition-archive-2018-photo-06@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Lưu trữ 2018 - ảnh 06) | `arc18_6.jpg` |
| 7 | `exhibition-archive-2020-photo-01@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Lưu trữ 2020 - ảnh 01) | `arc20_1.jpg` |
| 8 | `exhibition-archive-2020-photo-02@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Lưu trữ 2020 - ảnh 02) | `arc20_2.jpg` |
| 9 | `exhibition-archive-2020-photo-03@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Lưu trữ 2020 - ảnh 03) | `arc20_3.jpg` |
| 10 | `exhibition-archive-2020-photo-04@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Lưu trữ 2020 - ảnh 04) | `arc20_4.jpg` |
| 11 | `exhibition-archive-2020-photo-05@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Lưu trữ 2020 - ảnh 05) | `arc20_5.jpg` |
| 12 | `exhibition-archive-2020-photo-06@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Lưu trữ 2020 - ảnh 06) | `arc20_6.jpg` |
| 13 | `exhibition-archive-2023-photo-01@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Lưu trữ 2023 - ảnh 01) | `arc23_1.jpg` |
| 14 | `exhibition-archive-2023-photo-02@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Lưu trữ 2023 - ảnh 02) | `arc23_2.jpg` |
| 15 | `exhibition-archive-2023-photo-03@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Lưu trữ 2023 - ảnh 03) | `arc23_3.jpg` |
| 16 | `exhibition-archive-2023-photo-04@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Lưu trữ 2023 - ảnh 04) | `arc23_4.jpg` |
| 17 | `exhibition-archive-2023-photo-05@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Lưu trữ 2023 - ảnh 05) | `arc23_5.jpg` |
| 18 | `exhibition-archive-2023-photo-06@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Lưu trữ 2023 - ảnh 06) | `arc23_6.jpg` |
| 19 | `exhibition-archive-2025-photo-01@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Lưu trữ 2025 - ảnh 01) | `arc25_1.jpg` |
| 20 | `exhibition-archive-2025-photo-02@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Lưu trữ 2025 - ảnh 02) | `arc25_2.jpg` |
| 21 | `exhibition-archive-2025-photo-03@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Lưu trữ 2025 - ảnh 03) | `arc25_3.jpg` |
| 22 | `exhibition-archive-2025-photo-04@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Lưu trữ 2025 - ảnh 04) | `arc25_4.jpg` |
| 23 | `exhibition-archive-2025-photo-05@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Lưu trữ 2025 - ảnh 05) | `arc25_5.jpg` |
| 24 | `exhibition-archive-2025-photo-06@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Lưu trữ 2025 - ảnh 06) | `arc25_6.jpg` |
| 25 | `artist-minh-khue-editorial-portrait@2x` | 1200 × 1607 px | 600 × 804 px (3:4) | Về họa sĩ (Chân dung chính) | `artist_editorial_portrait.jpg` |
| 26 | `artist-hanoi-cafe-sketching@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Về họa sĩ (Ký họa buổi sớm Hà Nội) | `artist_hanoi_sketching.jpg` |
| 27 | `artist-milan-brera-teaching@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Về họa sĩ (Xưởng vẽ Brera, Milan) | `artist_milan_atelier.jpg` |
| 28 | `artist-minh-khue-studio-portrait@2x` | 1200 × 1607 px | 600 × 804 px (3:4) | Trang chủ (Giới thiệu họa sĩ) | `artist_portrait.jpg` |
| 29 | `artist-studio-pigments-materials@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Về họa sĩ (Chất liệu & sơn dầu) | `artist_studio_materials.jpg` |
| 30 | `hanoi-hoang-thanh-atelier@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Liên hệ (Không gian Hà Nội) | `contact_hanoi_studio_room.jpg` |
| 31 | `milan-brera-private-salon@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Liên hệ (Không gian Milan) | `contact_milan_salon_door.jpg` |
| 32 | `event-artist-talk-dialogue@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Tọa đàm cùng họa sĩ) | `event_artist_talk.jpg` |
| 33 | `event-monograph-book-launch@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Ra mắt sách chuyên khảo) | `event_monograph_salon.jpg` |
| 34 | `exhibition-curatorial-wall-view@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Bức tường giám tuyển) | `exhibition_curatorial_wall.jpg` |
| 35 | `exhibition-main-gallery-hall@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Phòng trưng bày chính) | `exhibition_gallery_hall.jpg` |
| 36 | `exhibition-hanoi-dawn-preview@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Triển lãm Hà Nội) | `exhibition_hanoi_preview.jpg` |
| 37 | `exhibition-milan-silent-light-installation@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Triển lãm Milan 2026) | `exhibition_milan_installation.jpg` |
| 38 | `exhibition-milan-solferino-salon@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Không gian Via Solferino) | `exhibition_milan_salon.jpg` |
| 39 | `exhibition-opening-night-reception@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Triển lãm (Đêm khai mạc) | `exhibition_opening_evening.jpg` |
| 40 | `gallery-linen-texture@2x` | 720 × 720 px | 360 × 360 px (tile nền) | Toàn bộ 5 trang (Nền giấy lanh) | `fine_flat_linen_bg.jpg` |
| 41 | `hanoi-old-quarter-sunlight@2x` | 2304 × 1286 px | 1152 × 648 px (16:9) | Trang chủ (Hero 01), Tác phẩm (AMK-25-01) | `hero_painting.jpg` |
| 42 | `afternoon-window-portrait@2x` | 1200 × 1607 px | 600 × 804 px (3:4) | Trang chủ, Tác phẩm (AMK-24-05) | `oil_figurative_window.jpg` |
| 43 | `hanoi-street-flower-vendor@2x` | 1200 × 1607 px | 600 × 804 px (3:4) | Trang chủ, Tác phẩm (AMK-25-06) | `oil_hanoi_flowers.jpg` |
| 44 | `milan-navigli-evening-canal@2x` | 2304 × 1286 px | 1152 × 648 px (16:9) | Trang chủ (Hero 03), Tác phẩm (AMK-19-14) | `oil_hero_milan_evening.jpg` |
| 45 | `mekong-dawn-river-market@2x` | 2304 × 1286 px | 1152 × 648 px (16:9) | Trang chủ (Hero 02), Tác phẩm (AMK-21-13) | `oil_hero_river_market.jpg` |
| 46 | `lombardy-cypress-sunset@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Trang chủ, Tác phẩm (AMK-ED-11) | `oil_lombardy_field.jpg` |
| 47 | `brera-courtyard-after-rain@2x` | 1200 × 1200 px | 600 × 600 px (1:1) | Trang chủ, Tác phẩm (AMK-25-02) | `oil_milan_courtyard.jpg` |
| 48 | `milan-navigli-afternoon-cafe@2x` | 1600 × 893 px | 800 × 446 px (16:9) | Trang chủ, Tác phẩm (AMK-25-03) | `oil_milan_navigli_cafe.jpg` |
| 49 | `central-coast-early-fishermen@2x` | 1200 × 1607 px | 600 × 804 px (3:4) | Trang chủ, Tác phẩm (AMK-20-15) | `oil_vietnam_fishermen.jpg` |
| 50 | `mu-cang-chai-golden-terraces@2x` | 1200 × 1607 px | 600 × 804 px (3:4) | Trang chủ, Tác phẩm (AMK-24-04) | `oil_vietnam_terraces.jpg` |
| 51 | `hanoi-banyan-lake-graphite-sketch@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Tác phẩm (AMK-20-16) | `work_graphite_fragment.jpg` |
| 52 | `vietnam-coastal-horizon-sketch@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Tác phẩm (AMK-23-07) | `work_horizon_study.jpg` |
| 53 | `brera-colonnade-ink-sketch@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Tác phẩm (AMK-24-08) | `work_milan_shadow.jpg` |
| 54 | `red-river-morning-mist-oil@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Tác phẩm (AMK-23-09) | `work_mist_river.jpg` |
| 55 | `milan-navigli-indigo-nocturne-oil@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Tác phẩm (AMK-ED-19) | `work_nocturne_indigo.jpg` |
| 56 | `lombardy-ochre-hills-oil@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Tác phẩm (AMK-19-17) | `work_ochre_silence.jpg` |
| 57 | `vietnamese-woman-ivory-ao-dai-portrait@2x` | 1200 × 896 px | 600 × 804 px (3:4) | Tác phẩm (AMK-ED-20) | `work_quiet_bone.jpg` |
| 58 | `ninh-binh-limestone-do-paper-sketch@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Tác phẩm (AMK-18-18) | `work_slate_collage.jpg` |
| 59 | `stoneware-raw-linen-still-life@2x` | 1200 × 1607 px | 600 × 804 px (3:4) | Tác phẩm (AMK-ED-10) | `work_still_life.jpg` |
| 60 | `lombardy-terracotta-rooftops-oil@2x` | 1600 × 1195 px | 800 × 597 px (4:3) | Tác phẩm (AMK-AR-12) | `work_terracotta_impasto.jpg` |

---

## 3. Gợi ý thông số nén khi chuyển sang `.webp`

- **Tranh sơn dầu, ký họa & chân dung:** Chất lượng `85–90%` (giữ nguyên độ phân giải `@2x`, không bật resize khi convert).
- **Nền giấy lanh (`gallery-linen-texture@2x`):** Chất lượng `80–85%` để tải trang nhanh mà vẫn giữ được thớ vải lanh mịn.