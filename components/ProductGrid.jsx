import ProductCard from "./ProductCard";

export default function ProductGrid({ products, onOpen }) {
  if (products.length === 0) {
    return (
      <div className="empty">
        <h3>Brak produktów spełniających kryteria</h3>
        <p>Zmień kategorię lub zakres cen.</p>
      </div>
    );
  }

  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onOpen={onOpen} />
      ))}
    </div>
  );
}
