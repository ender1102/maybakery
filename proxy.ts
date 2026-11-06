import { NextResponse, type NextRequest } from "next/server";

// Tiếng Việt là ngôn ngữ mặc định và không có tiền tố trong URL ("/menu/..."),
// tiếng Anh có tiền tố "/en" ("/en/menu/..."). Bên trong, mọi trang nằm ở app/[lang].
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // /en và /en/... đã đúng đường dẫn
  if (pathname === "/en" || pathname.startsWith("/en/")) return;

  // /vi/... → chuyển hẳn về đường dẫn không tiền tố để không trùng nội dung (tốt cho SEO)
  if (pathname === "/vi" || pathname.startsWith("/vi/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  // Còn lại là tiếng Việt: viết lại ngầm sang /vi/... (URL trên trình duyệt giữ nguyên)
  const url = request.nextUrl.clone();
  url.pathname = `/vi${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Bỏ qua file nội bộ của Next.js và các file tĩnh (ảnh, icon, sitemap.xml, robots.txt...)
  matcher: ["/((?!_next/|api/|.*\\..*).*)"],
};
