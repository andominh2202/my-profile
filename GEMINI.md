# Project: Personal Web Profile (d:\Web\webprofile)
- Stack: React 18 + TypeScript (strict) + Vite 6 (SPA, `base: '/my-profile/'`), Three.js, GSAP/ScrollTrigger, Lenis, Lucide React.
- Styling: CSS thuần. `src/styles/tokens.css` là nguồn Design Tokens duy nhất (4 themes + a11y); không cài Tailwind hay CSS framework khác, không thêm inline style mới.
- Constraints: Giữ nhẹ bundle (Three.js luôn lazy-load), bảo toàn 4 themes (Aurora, Midnight, Cyber, Polar Light) và A11yPanel. Không thêm dependency mới khi chưa được hỏi.
- Data: Toàn bộ nội dung cá nhân nằm tập trung tại `src/data/profile.ts` (tuân thủ `src/types/profile.ts`).
- Verification: Mọi thay đổi code phải chạy `npm run typecheck` và `npm run build`; thay đổi giao diện/tương tác phải kiểm chứng trên trình duyệt thật bằng `browser-qa`.