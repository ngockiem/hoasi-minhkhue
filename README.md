# Atelier Minh Khuê — Phòng Tranh Cá Nhân (Trang Web Demo)

> **Lưu ý bản quyền & mục đích sử dụng:**
> Đây là **trang web mẫu (demo)** — toàn bộ nội dung, tên họa sĩ, danh mục tác phẩm, lịch triển lãm và thông tin liên hệ trên trang đều mang tính chất minh họa, **không có thực**, và là sản phẩm thiết kế/phát triển của **NK làm web**.
> - Tên miền demo: `https://hoasi-minhkhue.nklamweb.com`

---

## Giới thiệu dự án

**Atelier Minh Khuê** là website trưng bày mỹ thuật đương đại theo phong cách phòng tranh châu Âu kết hợp cảm hứng sơn dầu Việt Nam, hỗ trợ chuyển đổi trực tiếp **song ngữ Việt – Anh (`VI | EN`)** và được xây dựng bằng **Next.js (App Router + Static Export), TypeScript và Tailwind CSS v4**.

### Các trang chính
- `/` — **Trang chủ (Salon)**: Hero slider chuyển cảnh mượt theo hiệu ứng lớp men sơn dầu, lưới tác phẩm chọn lọc (Bento Grid), giới thiệu họa sĩ và hộp thoại xem chi tiết / liên hệ sở hữu.
- `/works/` — **Danh mục tác phẩm**: Bộ lọc theo thể loại (*Tất cả*, *Sơn dầu*, *Phác thảo*, *Ấn bản*), phân trang và cửa sổ thông số bảo tàng.
- `/exhibitions/` — **Triển lãm & Sự kiện**: Slider trưng bày nổi bật 5 lớp tự động chạy, lịch trình sự kiện lọc theo nhóm và lưu trữ tư liệu triển lãm qua các năm.
- `/about/` — **Về họa sĩ**: Tiểu sử, hai xưởng vẽ tại Milan & Hà Nội, chất liệu khoáng thô – vải lanh Bỉ và hành trình triển lãm.
- `/contact/` — **Liên hệ**: Biểu mẫu hẹn xem tranh riêng tư, tự động điền tác phẩm quan tâm từ liên kết và thông tin hai phòng tranh đại diện.

---

## Công nghệ sử dụng

- **Framework**: Next.js 16 (App Router, `output: "export"`, `trailingSlash: true`)
- **Ngôn ngữ**: TypeScript
- **Giao diện**: Tailwind CSS v4, Lucide React
- **Phông chữ**: Cormorant Garamond, Plus Jakarta Sans, Be Vietnam Pro (`next/font/google`)
- **Biểu tượng & Tài nguyên**: Favicon đa định dạng (`icon.svg`, `favicon.ico`, `apple-icon.png`), ảnh tĩnh nội bộ trong `public/images/` và thanh thông báo mẫu **NK làm web** (`.demo-notice`).

---

## Chạy dự án trên máy cá nhân (Local)

Yêu cầu **Node.js 20+** và **npm**:

```bash
# Cài đặt thư viện phụ thuộc
npm install

# Chạy máy chủ phát triển ở cổng 3000
npm run dev
```

Truy cập `http://localhost:3000`.

Kiểm tra build xuất tĩnh (thư mục đầu ra `out/`):

```bash
npm run build
npm run lint
```

---

## Hướng dẫn Deploy lên GitHub Pages (`hoasi-minhkhue.nklamweb.com`)

Dự án đã được cấu hình sẵn để xuất tĩnh hoàn toàn (`output: "export"` trong `next.config.ts`) và đi kèm workflow tự động tại `.github/workflows/deploy.yml`:

1. **Đẩy mã nguồn lên GitHub** (nhánh `main`).
2. **Bật GitHub Pages**:
   - Vào **Repository → Settings → Pages**.
   - Tại mục **Build and deployment → Source**, chọn **GitHub Actions**.
3. **Cấu hình tên miền phụ (Custom Domain)**:
   - Tệp `public/CNAME` đã được thiết lập sẵn giá trị `hoasi-minhkhue.nklamweb.com` và `public/.nojekyll` đảm bảo GitHub Pages phục vụ đầy đủ thư mục `_next/`.
   - Tại trình quản lý DNS của tên miền `nklamweb.com`, tạo bản ghi `CNAME`:
     - **Host / Name**: `hoasi-minhkhue`
     - **Value / Target**: `<ten-tai-khoan-github>.github.io`
   - Quay lại **Settings → Pages → Custom domain**, kiểm tra `hoasi-minhkhue.nklamweb.com` và bật **Enforce HTTPS**.
4. Mỗi lần push lên nhánh `main` (hoặc chạy thủ công tại tab **Actions → Deploy to GitHub Pages**), GitHub Actions sẽ tự động build và phát hành phiên bản mới lên `https://hoasi-minhkhue.nklamweb.com`.

---

*Sản phẩm demo thiết kế & phát triển bởi **NK làm web**.*
