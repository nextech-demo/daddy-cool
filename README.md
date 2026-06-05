# 🍔 Daddy Cool — Landing Page

> **90s Retro American Diner** · The Global City, TP. Thủ Đức, TP.HCM

Landing page tĩnh (HTML/CSS/JS) cho nhà hàng **Daddy Cool Diner** — phong cách Mỹ thập niên 90, với đầy đủ hiệu ứng GSAP, smooth scroll Lenis, gallery lightbox và carousel menu.

---

## 📁 Cấu trúc dự án

```
daddycool/
├── index.html          # File HTML chính (toàn bộ sections)
├── css/
│   └── style.css       # Custom CSS (animations, masonry, components)
├── js/
│   └── main.js         # JavaScript chính (GSAP, Lenis, Swiper, GLightbox)
├── images/
│   ├── daddycool_logo.png
│   ├── 677102545_...jpg        # Hero background
│   ├── gallery/                # Ảnh gallery thực tế của quán
│   │   ├── 629872272_...jpg
│   │   ├── 639922743_...jpg
│   │   └── ...
│   └── 698783718_...jpg        # Menu đồ uống
└── sections/           # Backup từng section HTML riêng lẻ
    ├── navbar.html
    ├── hero.html
    ├── about.html
    ├── gallery.html
    ├── menu.html
    ├── reviews.html
    ├── location.html
    ├── cta.html
    └── footer.html
```

---

## 🚀 Chạy local

> ⚠️ Cần chạy qua **HTTP server** — **không** mở file `index.html` trực tiếp trên trình duyệt (`file://`).

### Cách 1 — `npx serve` (khuyến nghị)

```bash
npx serve . --listen 3000
```

Truy cập: **http://localhost:3000**

### Cách 2 — VS Code Live Server

Cài extension **Live Server** → chuột phải `index.html` → **Open with Live Server**.

### Cách 3 — Python

```bash
# Python 3
python -m http.server 3000
```

---

## 🛠 Công nghệ sử dụng

| Công nghệ | Mục đích | Nguồn |
|-----------|---------|-------|
| **HTML5** | Cấu trúc trang | — |
| **Tailwind CSS v3** | Utility-first styling | CDN |
| **Vanilla CSS** | Custom animations & components | `css/style.css` |
| **GSAP 3** | Scroll animations, hero reveal, parallax | CDN |
| **ScrollTrigger** | Kích hoạt animation theo scroll | CDN (plugin GSAP) |
| **Lenis** | Smooth scroll | CDN |
| **Swiper 11** | Menu carousel | CDN |
| **GLightbox** | Gallery lightbox | CDN |
| **Google Fonts** | Oswald + Be Vietnam Pro | CDN |

---

## 📐 Các Section

| # | ID | Mô tả |
|---|----|-------|
| 1 | `—` | **Navbar** — Sticky header, logo, nav links, mobile hamburger menu |
| 2 | `#hero` | **Hero** — Parallax background, H1 line-reveal, CTA buttons |
| 3 | `#about` | **About** — Giới thiệu quán, 3 feature cards, scrolling marquee |
| 4 | `#gallery` | **Gallery** — CSS Masonry grid, GLightbox lightbox |
| 5 | `#menu` | **Menu** — Swiper carousel (8 món ăn + 3 nhóm đồ uống) |
| 6 | `#reviews` | **Reviews** — 3 đánh giá khách hàng |
| 7 | `#location` | **Location** — Google Maps embed, địa chỉ, hotline, giờ mở cửa |
| 8 | `—` | **CTA** — Bottom call-to-action |
| 9 | `—` | **Footer** — Logo, social links (Facebook, Instagram, TikTok) |

---

## 🍹 Menu Đồ Uống

Được đọc từ menu thực tế của quán:

**Soft Drinks**
- Water — 19.000đ
- Super Coca-Cola / Coca Zero / Sprite / Fanta — 39.000đ

**Soda**
- Soda Chanh, Soda Dâu, Soda Táo, Soda Blueberries, Soda Blue Curacao — 49.000đ–55.000đ

**Milkshake**
- Vanilla / Chocolate / Strawberry — 79.000đ
- Banana — 89.000đ
- Oreo — 99.000đ

**Iced Tea**
- Lemon Iced Tea (Trà Chanh) — 49.000đ
- Peach Iced Tea (Trà Đào) — 59.000đ
- Lychee Iced Tea (Trà Vải) — 59.000đ

---

## 🎨 Design System

### Màu sắc

```css
retroRed:   #d9232a   /* Deep Red — màu chủ đạo */
retroBlue:  #1a4b8c   /* Royal Blue */
retroCream: #fdfbf7   /* Cream/White — màu nền */
neonRed:    #ff3333
neonBlue:   #3366ff
darkText:   #1f2937
```

### Font

- **Oswald** — Heading, labels, tags (bold, uppercase)
- **Be Vietnam Pro** — Body text, paragraphs

### Animations

- **Hero H1** — Line-reveal (clip + translateY qua GSAP)
- **Hero parallax** — Scroll-driven `yPercent` qua GSAP ScrollTrigger
- **Section fade-up** — `.gsap-fade-up` class tự động animate khi scroll vào viewport
- **Gallery stagger** — Cards xuất hiện lần lượt
- **Reviews stagger** — Cards fan in theo thứ tự
- **Marquee** — CSS infinite scroll ở section About
- **Neon pulse** — Button CTA nhấp nháy neon

---

## 📞 Thông tin quán

| | |
|-|-|
| **Địa chỉ** | Khu đô thị The Global City, TP. Thủ Đức, TP.HCM |
| **Hotline** | [0357 612 490](tel:0357612490) |
| **Giờ mở cửa** | 10:00 – 22:00 (Thứ 2 – Chủ Nhật) |
| **Facebook** | [facebook.com/daddycoolvn](https://www.facebook.com/daddycoolvn/) |
| **Instagram** | [instagram.com/daddycool.vn](https://www.instagram.com/daddycool.vn) |
| **TikTok** | [tiktok.com/@daddycool.diner](https://www.tiktok.com/@daddycool.diner) |
| **Google Maps** | [Chỉ đường](https://maps.app.goo.gl/Ljcvjt8u2MAPy4m76) |

---

## 📝 Ghi chú phát triển

- Tailwind CSS CDN **không hỗ trợ** purge/JIT cho file tách rời — nếu muốn production build cần cài `tailwindcss` CLI và compile.
- Thư mục `sections/` giữ lại các file HTML từng section riêng lẻ (backup) — không được load bởi `index.html` trong phiên bản hiện tại.
- Google Maps embed key không cần thiết cho iframe thông thường.

---

*Built with ❤️ for Daddy Cool Diner — EST. 2026*
