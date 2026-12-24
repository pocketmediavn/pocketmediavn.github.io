# Pocket Media Portfolio — Quy tắc phối hợp Agent Skills

Dự án Portfolio Website tĩnh cho team **Pocket Media** (Vite + React + TypeScript + Tailwind CSS v4), triển khai lên **GitHub Pages**.

---

## 1. Bộ 4 Agent Skills chuyên biệt (Không cài chồng chéo)

Chỉ sử dụng đúng 4 nhóm skill sau đây trong dự án; tuyệt đối **không** cài thêm các skill design tổng hợp/chồng chéo khác:

| Nhóm Skill | Thư mục trong dự án | Vai trò |
| :--- | :--- | :--- |
| **UI/UX Pro Max** | `.agents/skills/ui-ux-pro-max/` | Chốt Design System, bảng màu, typography, layout & UX patterns |
| **GSAP Official Skills** | `.agents/skills/gsap-core/`, `gsap-frameworks/`, `gsap-performance/`, `gsap-plugins/`, `gsap-react/`, `gsap-scrolltrigger/`, `gsap-timeline/`, `gsap-utils/` | Toàn bộ animation, timeline, marquee và ScrollTrigger trong React |
| **Liquid Glass Skill** | `.agents/skills/liquid-glass-skill/` (`apple-liquid-glass`) | Hiệu ứng kính lỏng có khúc xạ viền (tokens, refraction, fallback accessibility) |
| **Impeccable** | `.agent/skills/impeccable/` *(cùng hook tại `.agents/hooks.json`)* | Audit, `/impeccable critique` và `/impeccable polish` giao diện |

> **Lưu ý:** Antigravity tự động nhận diện cả `.agents/skills/` và `.agent/skills/`. Giữ nguyên `impeccable` tại `.agent/skills/impeccable/` để tương thích với `.agents/hooks.json` và CLI `impeccable`.

---

## 2. Quy tắc phối hợp theo 4 Giai đoạn

### Giai đoạn 1: Khung & Design System (`ui-ux-pro-max`)
- Dùng `ui-ux-pro-max` để chốt Design System nhất quán cho toàn site:
  - **Nền Dark mode:** `#050505`
  - **Màu chủ đạo:** Cam–Vàng gradient `#FF5500` → `#FFB800` theo logo Pocket Media
  - **Font tiếng Việt chuẩn:** Display font `Oswald` hoặc `Barlow Condensed`, kết hợp Body font `Be Vietnam Pro`

### Giai đoạn 2: Hero & Motion (Duy nhất `gsap-skills`)
- Dùng duy nhất **GSAP** (`gsap` + `@gsap/react`, tuân thủ bộ `gsap-skills` như `gsap-react`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-performance`) cho Hero entrance, ScrollTrigger và marquee.
- **KHÔNG** cài thêm `framer-motion` hay bất kỳ thư viện animation nào khác để tránh xung đột bundle và timeline.

### Giai đoạn 3: Liquid Glass có chọn lọc (`liquid-glass-skill` + `@creativoma/liquid-glass`)
- Áp dụng hiệu ứng kính lỏng có khúc xạ viền **có chọn lọc** chỉ cho:
  1. Thanh Navbar nổi (floating navbar)
  2. Các badge / pill nổi ở phần Hero
  3. Thẻ dịch vụ nổi bật (featured service card)
- **KHÔNG** lạm dụng Liquid Glass / SVG displacement filter lên toàn bộ thẻ nhỏ hoặc danh sách dài để đảm bảo mượt ổn định **60fps** và hỗ trợ fallback cho Safari / `prefers-reduced-motion` / `prefers-reduced-transparency`.

### Giai đoạn 4: Audit & Hoàn thiện (`impeccable`)
- Chạy `/impeccable critique` và `/impeccable polish` sau khi dựng xong từng section để rà soát hierarchy, độ tương phản, typography tiếng Việt, responsive và chất lượng chi tiết.

---

## 3. Lưu ý kỹ thuật (Windows & GitHub Pages)

- **Chạy script Python của UI/UX Pro Max trên Windows:** Luôn gọi `python` (Python 3.10.6 đã cài sẵn), ví dụ:
  ```powershell
  python .agents/skills/ui-ux-pro-max/scripts/search.py "<query>" --design-system
  ```
  Không dùng `python3` trên máy hiện tại (do alias mặc định của Microsoft Store không hoạt động).
- **Cấu hình đường dẫn tĩnh cho GitHub Pages:**
  - Giữ `base: './'` trong `vite.config.ts`.
  - Khi thêm ảnh, logo hoặc asset tĩnh, luôn import trực tiếp trong `src/` hoặc đặt trong `public/` với đường dẫn tương đối (`./...`), tránh hardcode đường dẫn bắt đầu bằng `/` để không lỗi 404 khi deploy subpath trên GitHub Pages.
  - Tự động deploy lên GitHub Pages qua `.github/workflows/deploy.yml` mỗi khi push nhánh `main` (hoặc chạy thủ công `npm run deploy` với `gh-pages`).
