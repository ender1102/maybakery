// Dữ liệu menu và đánh giá (tiếng Việt + tiếng Anh) — sửa ở đây để thay đổi nội dung web
import type { Locale } from "@/lib/i18n/config";

export const MAX_QTY = 50;

type Text = Record<Locale, string>;

export type CategoryId = "banh-kem" | "banh-mi" | "banh-ngot" | "do-uong";

export type Category = { id: CategoryId; name: string };

/** Món đã được dịch sang một ngôn ngữ — dùng trong giao diện */
export type MenuItem = {
  slug: string;
  name: string;
  category: CategoryId;
  price: number;
  image: string;
  desc: string;
  details: string;
};

export type Review = { name: string; role: string; stars: number; text: string };

const categoryData: { id: CategoryId; name: Text }[] = [
  { id: "banh-kem", name: { vi: "Bánh kem", en: "Cakes" } },
  { id: "banh-mi", name: { vi: "Bánh mì", en: "Bread" } },
  { id: "banh-ngot", name: { vi: "Bánh ngọt", en: "Pastries" } },
  { id: "do-uong", name: { vi: "Đồ uống", en: "Drinks" } },
];

const menuData: { slug: string; category: CategoryId; price: number; image: string; name: Text; desc: Text; details: Text }[] = [
  {
    slug: "banh-kem-dau-tay",
    category: "banh-kem",
    price: 350000,
    image: "banh-kem-dau.jpg",
    name: { vi: "Bánh kem dâu tây", en: "Strawberry cream cake" },
    desc: {
      vi: "Cốt bông lan mềm, kem tươi ít ngọt và dâu Đà Lạt. Size 18cm.",
      en: "Soft sponge, lightly sweet fresh cream and Da Lat strawberries. 18cm.",
    },
    details: {
      vi: "Ba lớp cốt bông lan vani xen kem tươi đánh bông và dâu tây Đà Lạt thái lát. Phần trang trí dùng dâu nguyên quả, phù hợp cho 6–8 người. Tiệm có thể ghi chữ chúc mừng miễn phí, vui lòng đặt trước ít nhất 1 ngày.",
      en: "Three layers of vanilla sponge with whipped fresh cream and sliced Da Lat strawberries, topped with whole berries. Serves 6–8. We can write a greeting for free; please order at least 1 day ahead.",
    },
  },
  {
    slug: "banh-kem-matcha",
    category: "banh-kem",
    price: 380000,
    image: "banh-kem-matcha.jpg",
    name: { vi: "Bánh kem matcha", en: "Matcha cream cake" },
    desc: {
      vi: "Matcha Nhật xen lớp kem phô mai, vị thanh, hơi đắng nhẹ.",
      en: "Japanese matcha layered with cream cheese, light with a gentle bitterness.",
    },
    details: {
      vi: "Cốt bánh matcha Uji Nhật Bản, xen lớp kem phô mai mascarpone mịn. Vị ngọt nhẹ, hậu đắng thanh của trà xanh, dành cho người không thích bánh quá ngọt. Size 18cm cho 6–8 người.",
      en: "Uji matcha sponge from Japan layered with smooth mascarpone cream. Lightly sweet with a clean green tea finish, for those who prefer less sugar. 18cm, serves 6–8.",
    },
  },
  {
    slug: "banh-mi-bo-toi",
    category: "banh-mi",
    price: 25000,
    image: "banh-mi-bo-toi.jpg",
    name: { vi: "Bánh mì bơ tỏi", en: "Garlic butter bread" },
    desc: {
      vi: "Vỏ giòn, ruột mềm, phết bơ tỏi và lá mùi tây.",
      en: "Crisp crust, soft inside, brushed with garlic butter and parsley.",
    },
    details: {
      vi: "Bánh mì ổ nhỏ nướng mỗi sáng, phết bơ tỏi phi thơm cùng lá mùi tây tươi rồi nướng lại cho giòn mép. Ngon nhất khi ăn nóng, dùng kèm súp hoặc ăn không đều hợp.",
      en: "Small loaves baked every morning, brushed with fried garlic butter and fresh parsley, then toasted until the edges are crisp. Best eaten warm, on its own or with soup.",
    },
  },
  {
    slug: "banh-mi-hoa-cuc",
    category: "banh-mi",
    price: 85000,
    image: "banh-mi-hoa-cuc.jpg",
    name: { vi: "Bánh mì hoa cúc", en: "Braided brioche" },
    desc: {
      vi: "Brioche bện tay, thơm bơ và mật ong, xé từng thớ.",
      en: "Hand-braided brioche with butter and honey that pulls apart in strands.",
    },
    details: {
      vi: "Bột brioche ủ lạnh 12 tiếng với bơ, trứng và mật ong, bện tay thành ổ lớn. Ruột bánh mềm, xé ra từng thớ dài, thơm mùi bơ. Bảo quản trong túi kín được 3 ngày.",
      en: "Brioche dough cold-proofed for 12 hours with butter, eggs and honey, then braided by hand into a large loaf. Soft, buttery and pulls apart in long strands. Keeps 3 days in a sealed bag.",
    },
  },
  {
    slug: "croissant-bo-phap",
    category: "banh-ngot",
    price: 35000,
    image: "croissant.jpg",
    name: { vi: "Croissant bơ Pháp", en: "French butter croissant" },
    desc: {
      vi: "27 lớp bột cán tay với bơ Pháp, giòn rụm bên ngoài.",
      en: "27 hand-rolled layers with French butter, flaky on the outside.",
    },
    details: {
      vi: "Bột cán gấp 27 lớp với bơ lạt nhập từ Pháp, ủ qua đêm và nướng mỗi sáng. Vỏ ngoài giòn rụm, bên trong rỗng xốp như tổ ong. Nên dùng trong ngày để giữ độ giòn.",
      en: "Dough laminated into 27 layers with imported French unsalted butter, rested overnight and baked every morning. Flaky outside with an open honeycomb crumb. Best eaten the same day.",
    },
  },
  {
    slug: "tiramisu",
    category: "banh-ngot",
    price: 55000,
    image: "tiramisu.jpg",
    name: { vi: "Tiramisu", en: "Tiramisu" },
    desc: {
      vi: "Mascarpone, cà phê espresso và bột cacao nguyên chất.",
      en: "Mascarpone, espresso and pure cocoa powder.",
    },
    details: {
      vi: "Bánh ladyfinger nhúng espresso đậm, xen lớp kem mascarpone đánh bông và phủ bột cacao nguyên chất. Đựng trong ly thủy tinh tiện mang đi, bảo quản lạnh.",
      en: "Ladyfingers dipped in strong espresso, layered with whipped mascarpone cream and dusted with pure cocoa. Served in a glass jar to take away; keep refrigerated.",
    },
  },
  {
    slug: "bong-lan-trung-muoi",
    category: "banh-ngot",
    price: 45000,
    image: "bong-lan-trung-muoi.jpg",
    name: { vi: "Bông lan trứng muối", en: "Salted egg sponge cake" },
    desc: {
      vi: "Món bán chạy nhất: chà bông, trứng muối và sốt bơ.",
      en: "Our best seller: pork floss, salted egg and butter sauce.",
    },
    details: {
      vi: "Cốt bông lan mềm ẩm phủ sốt bơ trứng béo, chà bông gà và trứng muối nướng bùi. Đây là món bán chạy nhất của tiệm, thường hết trước buổi trưa.",
      en: "Moist sponge topped with rich egg butter sauce, chicken floss and baked salted egg yolk. Our best seller, usually sold out before noon.",
    },
  },
  {
    slug: "ca-phe-sua-da",
    category: "do-uong",
    price: 29000,
    image: "ca-phe-sua.jpg",
    name: { vi: "Cà phê sữa đá", en: "Vietnamese iced milk coffee" },
    desc: {
      vi: "Robusta Buôn Ma Thuột pha phin, sữa đặc vừa đủ.",
      en: "Buon Ma Thuot robusta brewed in a phin with just enough condensed milk.",
    },
    details: {
      vi: "Robusta Buôn Ma Thuột rang mộc, pha phin chậm rồi hòa sữa đặc vừa đủ ngọt. Uống cùng croissant hoặc bánh mì bơ tỏi cho bữa sáng nhanh gọn.",
      en: "Plain-roasted Buon Ma Thuot robusta, slow-dripped through a phin and mixed with just enough condensed milk. Pair it with a croissant or garlic bread for a quick breakfast.",
    },
  },
  {
    slug: "tra-dao-cam-sa",
    category: "do-uong",
    price: 39000,
    image: "tra-dao.jpg",
    name: { vi: "Trà đào cam sả", en: "Peach, orange & lemongrass tea" },
    desc: {
      vi: "Đào miếng giòn, cam tươi và sả thơm, giải nhiệt.",
      en: "Crunchy peach slices, fresh orange and fragrant lemongrass. Refreshing.",
    },
    details: {
      vi: "Trà đen ủ lạnh với sả đập dập, thêm cam vắt tươi và đào ngâm miếng giòn. Vị chua ngọt nhẹ, rất hợp ngày nắng nóng.",
      en: "Cold-brewed black tea with crushed lemongrass, fresh-squeezed orange and crunchy peach slices. Lightly sweet and tangy, perfect for hot days.",
    },
  },
  {
    slug: "cacao-nong",
    category: "do-uong",
    price: 35000,
    image: "cacao-nong.jpg",
    name: { vi: "Cacao nóng", en: "Hot cocoa" },
    desc: {
      vi: "Cacao Bến Tre đậm vị, phủ kem tươi.",
      en: "Rich Ben Tre cocoa topped with whipped cream.",
    },
    details: {
      vi: "Bột cacao nguyên chất từ Bến Tre nấu cùng sữa tươi, phủ một lớp kem tươi đánh bông. Đậm vị, ít ngọt, ấm bụng cho những buổi sáng mưa.",
      en: "Pure Ben Tre cocoa simmered with fresh milk and topped with whipped cream. Rich, not too sweet, and warming on rainy mornings.",
    },
  },
];

const reviewData: { name: string; stars: number; role: Text; text: Text }[] = [
  {
    name: "Chị Lan",
    stars: 5,
    role: { vi: "Khách quen", en: "Regular customer" },
    text: {
      vi: "Bánh kem dâu ít ngọt, cả nhà ăn hết sạch. Đặt bánh sinh nhật cho con lần nào cũng đúng giờ.",
      en: "The strawberry cake isn't too sweet and the whole family finished it. Every birthday cake I've ordered for my kids was on time.",
    },
  },
  {
    name: "Anh Minh",
    stars: 5,
    role: { vi: "Nhân viên văn phòng", en: "Office worker" },
    text: {
      vi: "Sáng nào cũng ghé mua croissant với cà phê sữa. Croissant giòn y như ở Pháp.",
      en: "I stop by every morning for a croissant and iced milk coffee. The croissants are as flaky as in France.",
    },
  },
  {
    name: "Bạn Thảo",
    stars: 4,
    role: { vi: "Sinh viên", en: "Student" },
    text: {
      vi: "Bông lan trứng muối ngon xuất sắc, giá hợp lý. Tiệm nhỏ nhưng rất ấm cúng.",
      en: "The salted egg sponge cake is excellent and fairly priced. A small but very cozy shop.",
    },
  },
];

/** Danh sách slug của mọi món (không phụ thuộc ngôn ngữ) */
export const menuSlugs = menuData.map((m) => m.slug);

export function getCategories(locale: Locale): Category[] {
  return categoryData.map((c) => ({ id: c.id, name: c.name[locale] }));
}

export function getCategoryName(id: CategoryId, locale: Locale) {
  return categoryData.find((c) => c.id === id)?.name[locale] ?? "";
}

export function getMenu(locale: Locale): MenuItem[] {
  return menuData.map((m) => ({
    slug: m.slug,
    category: m.category,
    price: m.price,
    image: m.image,
    name: m.name[locale],
    desc: m.desc[locale],
    details: m.details[locale],
  }));
}

export function getItem(slug: string, locale: Locale) {
  return getMenu(locale).find((m) => m.slug === slug);
}

/** Giá của một món (dùng cho giỏ hàng, không phụ thuộc ngôn ngữ) */
export function getPrice(slug: string) {
  return menuData.find((m) => m.slug === slug)?.price ?? 0;
}

export function getReviews(locale: Locale): Review[] {
  return reviewData.map((r) => ({ name: r.name, stars: r.stars, role: r.role[locale], text: r.text[locale] }));
}

export const averageRating = reviewData.reduce((s, r) => s + r.stars, 0) / reviewData.length;
export const reviewCount = reviewData.length;
