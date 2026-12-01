import { useEffect, useState } from "react";
import { getCategory } from "../data/categories";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/format";
import { getProductImages } from "../utils/images";
import ProductImage from "./ProductImage";

export default function ProductModal({ product, onClose }) {
  const { addItem } = useCart();
  const images = getProductImages(product);
  const [active, setActive] = useState(0);

  // zamykanie klawiszem Escape
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Zamknij">
          ×
        </button>

        <div>
          <ProductImage className="gallery-main" product={product} src={images[active]} />
          {images.length > 1 && (
            <div className="thumbs">
              {images.map((src, i) => (
                <ProductImage
                  key={src}
                  className={`thumb ${i === active ? "active" : ""}`}
                  product={product}
                  src={src}
                  alt={`${product.name} – zdjęcie ${i + 1}`}
                  onClick={() => setActive(i)}
                />
              ))}
            </div>
          )}
        </div>

        <div>
          <span className="card-cat">{getCategory(product.category)?.name}</span>
          <h2>{product.name}</h2>
          <div className="card-price">{formatPrice(product.price)}</div>
          <p>{product.description}</p>
          <button className="btn" onClick={() => addItem(product)}>
            Dodaj do koszyka
          </button>
        </div>
      </div>
    </div>
  );
}
