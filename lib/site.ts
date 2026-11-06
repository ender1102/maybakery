// Thông tin chung của tiệm — dùng cho giao diện, SEO và dữ liệu có cấu trúc

function resolveSiteUrl() {
  // 1. Đặt NEXT_PUBLIC_SITE_URL trên Vercel khi có tên miền riêng (vd: https://tiembanhmay.vn)
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  // 2. Vercel tự cung cấp tên miền production (vd: tiem-banh-may.vercel.app)
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  // 3. Chạy trên máy
  return "http://localhost:5000";
}

export const site = {
  // Tên thương hiệu giữ nguyên ở mọi ngôn ngữ; mô tả, địa chỉ, giờ mở cửa dạng chữ nằm trong lib/i18n/dictionaries
  name: "Tiệm Bánh Mây",
  shortName: "Bánh Mây",
  url: resolveSiteUrl(),
  phone: "0901 234 567",
  phoneHref: "tel:+84901234567",
  phoneIntl: "+84901234567",
  email: "xinchao@tiembanhmay.vn",
  address: {
    street: "123 Nguyễn Huệ",
    district: "Quận 1",
    city: "TP. Hồ Chí Minh",
    country: "VN",
  },
  geo: { lat: 10.7745, lng: 106.7038 },
  hours: [
    { time: "6:30 – 21:00", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "06:30", closes: "21:00" },
    { time: "7:00 – 22:00", days: ["Saturday", "Sunday"], opens: "07:00", closes: "22:00" },
  ],
  mapEmbed: "https://maps.google.com/maps?q=Nguyen%20Hue%20Quan%201%20Ho%20Chi%20Minh&z=16&output=embed",
  ogImage: "/images/hero.jpg",
  foundingYear: 2019,
};
