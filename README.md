# Tiệm Bánh Mây 🥐

Website giới thiệu tiệm bánh, làm bằng **Bun + Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + shadcn/ui + Zustand + React Hook Form + Zod + next-themes + GSAP**, chuẩn SEO, deploy bằng **GitHub + Vercel**.

Tính năng:
- Trang chủ, menu có bộ lọc theo loại bánh, giới thiệu, đánh giá, form đặt bánh, liên hệ có bản đồ.
- **Hai ngôn ngữ**: tiếng Việt ở `/` (ví dụ `/menu/croissant-bo-phap`), tiếng Anh ở `/en` (ví dụ `/en/menu/croissant-bo-phap`). Nút **EN / VI** trên thanh menu chuyển ngôn ngữ mà vẫn giữ trang đang xem.
- **Giao diện sáng / tối**: nút mặt trăng / mặt trời trên thanh menu. Lần đầu vào web sẽ theo cài đặt của máy.
- Mỗi món có trang riêng ở cả hai ngôn ngữ, được tạo sẵn khi build.
- Giỏ hàng (Zustand): thêm, sửa số lượng, xoá món, xem tổng tiền. Giỏ vẫn còn sau khi tải lại trang.
- Form đặt bánh (React Hook Form + Zod) báo lỗi dưới từng ô theo ngôn ngữ đang chọn. Form là **bản demo**, chưa gửi đơn tới tiệm.
- SEO: title, description, canonical, Open Graph/Twitter cho từng trang; `sitemap.xml`, `robots.txt`, `manifest`, favicon; dữ liệu có cấu trúc JSON-LD (Bakery, Product, Breadcrumb); thẻ `hreflang` cho hai ngôn ngữ; trang 404 song ngữ.

## Cấu trúc thư mục

Thư mục `maycake` chính là toàn bộ dự án được đưa lên GitHub:

```
maycake/
  package.json, next.config.ts, tsconfig.json ...  ← File cấu hình
  app/
    [lang]/               ← Mọi trang, tạo cho cả "vi" và "en"
      layout.tsx          ← Khung chung: font, header, footer, giỏ hàng, SEO mặc định
      page.tsx            ← Trang chủ
      menu/[slug]/page.tsx← Trang chi tiết từng món
      not-found.tsx       ← Trang 404
    sitemap.ts, robots.ts, manifest.ts, icon.svg  ← Các file SEO
    globals.css           ← Màu sắc giao diện sáng + tối (khối .dark) và Tailwind
  components/
    ui/                   ← Component shadcn/ui (Button, Input, Sheet...)
    sections/             ← Các phần của trang chủ (Hero, Menu, Đặt bánh...)
                            (Hero cuộn: GSAP + ScrollTrigger + SplitText trong sections/hero.tsx)
    site-header.tsx, site-footer.tsx, cart-sheet.tsx, json-ld.tsx ...
  lib/
    data.ts               ← MENU, GIÁ, ĐÁNH GIÁ bằng cả 2 thứ tiếng (muốn đổi món/giá thì sửa ở đây)
    i18n/dictionaries/    ← Chữ trên giao diện: vi.ts (tiếng Việt), en.ts (tiếng Anh)
    site.ts               ← Tên tiệm, địa chỉ, giờ mở cửa, số điện thoại, địa chỉ web
    order-schema.ts       ← Quy tắc kiểm tra form (Zod)
  proxy.ts                ← Điều hướng ngôn ngữ: "/" là tiếng Việt, "/en" là tiếng Anh
  store/cart.ts           ← Giỏ hàng (Zustand)
  public/images/          ← Ảnh bánh và ảnh tiệm
  public/images/hero/     ← Ảnh tách nền cho hero cuộn (bánh 2 mặt, mây, bàn gỗ)
  public/images/process/  ← Ảnh 4 bước "Từ bột đến lò" và nguyên liệu tách nền
```

## Chạy thử trên máy

Dự án dùng [Bun](https://bun.sh) để cài thư viện và chạy lệnh (cần cài Bun bản 1.3 trở lên; Next.js vẫn cần [Node.js](https://nodejs.org) bản 20 trở lên).

```bash
bun install      # cài thư viện (chỉ cần chạy lần đầu)
bun run dev      # mở web xem thử tại http://localhost:5000
bun run build    # build bản chính thức (giống bước Vercel sẽ chạy)
```