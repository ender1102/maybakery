import { notFound } from "next/navigation";

// Mọi đường dẫn không tồn tại đều hiện trang 404 có đủ header, footer và đúng ngôn ngữ
export default function CatchAll() {
  notFound();
}
