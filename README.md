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

---

# Hướng dẫn đưa web lên Internet (GitHub + Vercel)

Quy trình gồm 3 bước:

| Bước | Nghĩa là gì | Ví dụ dễ hiểu |
|---|---|---|
| **1. Commit** | Lưu một mốc code trên máy, kèm ghi chú | Đóng gói hàng tại chỗ |
| **2. Push** | Gửi các mốc commit lên kho GitHub | Gửi hàng vào kho |
| **3. Deploy** | Vercel lấy code từ GitHub, build và xuất bản thành link web | Đưa hàng lên kệ |

## Bước 0: Tạo tài khoản (làm một lần)

1. Vào **https://github.com**, bấm **Sign up**, rồi chọn **Continue with Google**.
2. Vào **https://vercel.com**, bấm **Sign Up**, chọn **Continue with GitHub**, rồi bấm **Authorize Vercel**.

## Bước 1: Tạo kho (repository) trên GitHub

1. Trên GitHub, bấm dấu **+** ở góc phải trên, chọn **New repository**.
2. **Repository name**: ví dụ `tiem-banh-may`.
3. Chọn **Public**, **không** tick "Add a README file".
4. Bấm **Create repository**, rồi copy link dạng `https://github.com/<ten-ban>/tiem-banh-may.git`.

## Bước 2: Commit và Push code lên GitHub

Chỉ đưa **nội dung thư mục `maycake`** lên GitHub. Trên Replit, mở tab **Shell** rồi chạy:

```bash
cd maycake                                 # đứng trong thư mục maycake
git init                                   # chỉ cần lần đầu                                   # chỉ cần lần đầu
git add .
git commit -m "Làm lại web bằng Next.js"   # Commit
git branch -M main
git remote add origin https://github.com/<ten-ban>/tiem-banh-may.git   # chỉ cần lần đầu
git push -u origin main                    # Push
```
> Nếu bị hỏi mật khẩu khi push: GitHub không nhận mật khẩu thường. Vào **Settings → Developer settings → Personal access tokens**, tạo token rồi dán vào chỗ mật khẩu.

> Tải lại trang GitHub, bạn sẽ thấy ngay `app`, `components`, `lib`, `public`, `package.json`... ở trang đầu của repo.

> `node_modules` và `.next` nằm trong `.gitignore` nên **không** bị đẩy lên GitHub. Vercel sẽ tự cài và build lại.

## Bước 3: Kết nối Vercel với GitHub và Deploy

1. Vào **https://vercel.com/new** (hoặc Dashboard → **Add New… → Project**).
2. Ở **Import Git Repository**, tìm `tiem-banh-may` rồi bấm **Import**.
   - Không thấy repo? Bấm **Adjust GitHub App Permissions** và cấp quyền cho repo.
3. Màn hình **Configure Project**: Vercel tự nhận diện Next.js, bạn chỉ cần kiểm tra:

   | Mục | Giá trị đúng |
   |---|---|
   | Framework Preset | **Next.js** |
   | Root Directory | `./` (để nguyên) |
   | Build Command | để mặc định (`next build`) |
   | Output Directory | để mặc định (**không** điền `dist`) |
   | Install Command | để mặc định (Vercel thấy file `bun.lock` sẽ tự dùng `bun install`) |
   | Environment Variables | Không bắt buộc (xem Bước 5) |

4. Bấm **Deploy**, chờ khoảng 1–2 phút.
5. Khi thấy 🎉 **Congratulations!**, bấm **Continue to Dashboard**. Link web có dạng `https://tiem-banh-may.vercel.app`.

## Bước 4: Cập nhật web sau này

1. Sửa code, ví dụ đổi giá bánh trong `lib/data.ts`.
2. **Commit**, ví dụ `Đổi giá bánh kem`.
3. **Push** lên GitHub.
4. Vercel **tự động** build lại và cập nhật web sau 1–2 phút.

Muốn quay lại bản cũ: trên Vercel, vào tab **Deployments**, chọn bản cũ, bấm **⋯ → Promote to Production** (hoặc **Instant Rollback**).

## Bước 5: Địa chỉ web cho SEO (biến môi trường)

Sitemap, canonical và ảnh chia sẻ (Open Graph) cần biết địa chỉ thật của web. Code tự chọn theo thứ tự:

1. Biến **`NEXT_PUBLIC_SITE_URL`** nếu bạn có đặt.
2. Nếu không có, dùng tên miền Vercel tự cấp (ví dụ `https://tiem-banh-may.vercel.app`).
3. Khi chạy trên máy, dùng `http://localhost:5000`.

Vì vậy **lần deploy đầu không cần làm gì**. Danh sách biến có thể đặt nằm trong file `.env.example` (muốn thử trên máy thì sao chép thành `.env.local`). Khi gắn tên miền riêng, hãy đặt biến này:

1. Vercel → project → **Settings → Environment Variables**.
2. **Key**: `NEXT_PUBLIC_SITE_URL`, **Value**: `https://tiembanhmay.vn` (tên miền của bạn, không có dấu `/` ở cuối), chọn môi trường **Production**.
3. Bấm **Save**, sau đó vào **Deployments**, chọn bản mới nhất, bấm **⋯ → Redeploy** để áp dụng.

Kiểm tra: mở `https://<web-cua-ban>/sitemap.xml` và `https://<web-cua-ban>/robots.txt`, các link bên trong phải là tên miền thật.

## Bước 6 (tuỳ chọn): Gắn tên miền riêng

1. Mua tên miền (ví dụ `tiembanhmay.vn`) ở Mắt Bão, PA Vietnam, Namecheap, GoDaddy..., hoặc mua ngay trong Vercel ở mục **Domains**.
2. Vercel → project → **Settings → Domains**, gõ tên miền rồi bấm **Add**.
3. Vercel hiện các bản ghi DNS cần thêm, thường là:
   - Tên miền chính: bản ghi **A**, trỏ tới `76.76.21.21`
   - `www`: bản ghi **CNAME**, trỏ tới `cname.vercel-dns.com`

   (Hãy dùng đúng giá trị Vercel hiển thị cho bạn.)
4. Vào trang quản lý DNS ở nơi mua tên miền và thêm các bản ghi đó.
5. Chờ vài phút đến vài giờ, đến khi Vercel hiện ✅ **Valid Configuration**. HTTPS được cấp tự động.
6. Làm **Bước 5** để SEO dùng đúng tên miền mới.

## Sau khi web chạy: gửi web cho Google

1. Vào **https://search.google.com/search-console**, chọn **Thêm tài sản** rồi nhập địa chỉ web.
2. Xác minh quyền sở hữu theo hướng dẫn (với tên miền riêng, thường thêm bản ghi DNS TXT).
3. Vào mục **Sơ đồ trang web (Sitemaps)**, nhập `sitemap.xml` rồi bấm **Gửi**.

## Gặp lỗi thường gặp

| Lỗi | Cách xử lý |
|---|---|
| Vercel báo `Build failed` | Mở tab **Building** để xem log. Chạy thử `bun run build` trên máy trước, chạy được rồi mới push lại |
| Web hiện trang 404 của Vercel hoặc báo không tìm thấy Next.js | Vào **Settings → Build and Deployment**, kiểm tra **Root Directory** là `./`, **Framework Preset** là Next.js và **Output Directory** để trống |
| Không thấy repo khi Import | Cấp quyền tại **Adjust GitHub App Permissions** |
| Push bị từ chối mật khẩu | Dùng **Personal access token** (xem Bước 2) |
| Ảnh không hiện | Ảnh phải nằm trong `public/images/`, tên file khớp đúng chữ hoa/thường với `lib/data.ts` |
| `bun install` lỗi không tải được `package-firewall.replit.internal` | File `bun.lock` đang chứa địa chỉ nội bộ của Replit. Trên Replit, chạy `bun run lockfile:public` trong thư mục `maycake`, rồi commit và push lại |
