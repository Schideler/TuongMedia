# Portfolio Website — tuongmedia.vn (Minimal & Editorial)

Mẫu portfolio cá nhân / studio (`tuongmedia.vn`) phong cách **Minimal / Editorial**, hỗ trợ sẵn **song ngữ Việt – Anh**, **Light / Dark Mode**, hiệu ứng chuyển động mượt mà, bộ lọc dự án, modal đọc Case Study & Bài viết, mục Dịch vụ, Nhận xét khách hàng, SEO/Open Graph và **trang CV chuẩn in A4 đồng bộ dữ liệu**.

> Bạn có thể mở trực tiếp `index.html` hoặc `cv.html` bằng trình duyệt mà không cần cài đặt Node/bundler hay server.

---

## Cấu trúc thư mục

```text
web-portfolio/
├── index.html                  # Trang Portfolio chính (đã gắn SEO, Open Graph, Canonical)
├── cv.html                     # Trang CV chuẩn A4 (in hoặc lưu PDF trực tiếp)
├── CNAME                       # Khai báo tên miền riêng tuongmedia.vn cho GitHub Pages
├── robots.txt                  # Khai báo cho công cụ tìm kiếm
├── sitemap.xml                 # Sơ đồ trang cho tuongmedia.vn
├── css/
│   ├── style.css               # Design System, hiệu ứng, typography & responsive cho Portfolio
│   └── cv.css                  # Kiểu trình bày và định dạng in A4 (@page) cho CV
├── js/
│   ├── portfolio-config.js     # Toàn bộ nội dung cá nhân/studio (sửa duy nhất ở đây)
│   ├── main.js                 # Controller cho Portfolio (render, lọc, hiệu ứng, modal, form)
│   └── cv.js                   # Controller tự động đồng bộ dữ liệu sang cv.html
├── assets/
│   ├── og-cover.png            # Ảnh preview 1200x630 khi chia sẻ link tuongmedia.vn lên MXH
│   ├── avatar-placeholder.svg  # Ảnh đại diện mẫu (tỷ lệ 4:5)
│   ├── project-1.svg ... 4.svg # Ảnh minh họa dự án mẫu (tỷ lệ 16:10)
│   └── favicon.svg             # Biểu tượng tab trình duyệt (TM)
└── README.md
```

---

## Hướng dẫn đưa lên tên miền `tuongmedia.vn`

### Bước 1: Kiểm tra & đăng ký tên miền `.vn`
Tên miền `.vn` được quản lý tại Việt Nam — bạn hãy kiểm tra xem `tuongmedia.vn` còn trống hay chưa và đăng ký tại một nhà cung cấp uy tín trong nước (ví dụ: **iNET**, **Tenten**, **PA Việt Nam**, **Mắt Bão**, **Nhân Hòa**).

### Bước 2: Đưa mã nguồn lên hosting miễn phí (chọn 1 trong 2 cách)

#### Cách A: GitHub Pages (đã có sẵn file `CNAME`)
1. Tạo repository trên GitHub và đẩy toàn bộ thư mục `web-portfolio` lên nhánh `main`.
2. Vào **Settings → Pages**: chọn **Deploy from a branch** → nhánh `main` → thư mục `/ (root)`.
3. Ở trang cấu hình DNS tại nhà đăng ký tên miền `tuongmedia.vn`, thêm các bản ghi sau:
   - `A` record cho `@` trỏ về 4 IP của GitHub Pages:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - `CNAME` record cho `www` trỏ về `<github-username>.github.io`.
4. Quay lại **Settings → Pages**, tích chọn **Enforce HTTPS** sau khi DNS cập nhật xong (thường 5–30 phút).

#### Cách B: Cloudflare Pages hoặc Vercel (tốc độ cao tại Việt Nam)
1. Kéo thả hoặc kết nối repo GitHub lên **Cloudflare Pages** / **Vercel**.
2. Vào mục **Custom Domains**, nhập `tuongmedia.vn` và trỏ bản ghi DNS theo hướng dẫn hiển thị trên dashboard của nền tảng đó (SSL tự động miễn phí).

---

## Hướng dẫn tùy chỉnh nội dung

### 1. Sửa thông tin thương hiệu, email, dự án & CV
Mở file `js/portfolio-config.js` và sửa trong `window.PORTFOLIO_DATA`:
- `profile`: chỉnh `email` (`contact@tuongmedia.vn` hoặc Gmail cá nhân của bạn), `phone`, `avatar`, `cvUrl`, `socials`, và nội dung song ngữ `vi`/`en`.
- `sections`: đặt `true` / `false` để bật hoặc tắt từng mục (`services`, `writing`, `testimonials`).
- `projects`, `services`, `capabilities`, `experience`, `education`, `articles`, `testimonials`: điền nội dung thực tế của bạn.

### 2. Thay ảnh thật & ảnh preview chia sẻ link
- Thay `assets/avatar-placeholder.svg` (tỷ lệ **4:5**) và `assets/project-1.svg`... (tỷ lệ **16:10**) bằng ảnh của bạn rồi cập nhật trong `js/portfolio-config.js`.
- Khi chia sẻ link `https://tuongmedia.vn/` lên Facebook, Zalo hoặc LinkedIn, nền tảng sẽ lấy ảnh `assets/og-cover.png` (1200×630) đã khai báo trong `index.html`.
