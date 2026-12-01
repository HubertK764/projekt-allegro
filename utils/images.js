import { getCategory } from "../data/categories";

const BASE = import.meta.env.BASE_URL; // "./" w buildzie

// Ścieżki do zdjęć produktu: public/images/products/<id>-1.jpg, <id>-2.jpg ...
export function getProductImages(product) {
  const count = Math.max(1, product.imageCount ?? 1);
  return Array.from(
    { length: count },
    (_, i) => `${BASE}images/products/${product.id}-${i + 1}.jpg`
  );
}

// Zastępcza grafika (SVG) pokazywana, gdy pliku ze zdjęciem brak
export function getPlaceholder(product) {
  const icon = getCategory(product.category)?.icon ?? "📦";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
    <rect width="400" height="400" fill="#f1f3f5"/>
    <text x="200" y="215" font-size="120" text-anchor="middle">${icon}</text>
    <text x="200" y="300" font-size="16" fill="#868e96" text-anchor="middle" font-family="sans-serif">brak zdjęcia</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
