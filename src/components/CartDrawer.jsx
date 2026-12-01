import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/format";
import { getProductImages } from "../utils/images";
import ProductImage from "./ProductImage";

export default function CartDrawer({ onClose }) {
  const { items, total, setQty, removeItem, clear } = useCart();

  const handleCheckout = () => {
    alert("To tylko demo – tu podłączysz płatności 🙂");
  };

  return (
    <>
      <div className="overlay" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-label="Koszyk">
        <div className="drawer-head">
          <h2>Twój koszyk</h2>
          <button className="modal-close" style={{ position: "static" }} onClick={onClose}>
            ×
          </button>
        </div>

        <div className="drawer-items">
          {items.length === 0 && <p className="empty">Koszyk jest pusty.</p>}
          {items.map(({ product, qty }) => (
            <div className="cart-item" key={product.id}>
              <ProductImage product={product} src={getProductImages(product)[0]} />
              <div>
                <div className="cart-item-name">{product.name}</div>
                <div className="qty">
                  <button onClick={() => setQty(product.id, qty - 1)}>−</button>
                  <span>{qty}</span>
                  <button onClick={() => setQty(product.id, qty + 1)}>+</button>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <strong>{formatPrice(product.price * qty)}</strong>
                <div>
                  <button className="remove-btn" onClick={() => removeItem(product.id)}>
                    usuń
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {items.length > 0 && (
          <div className="drawer-foot">
            <div className="total">
              <span>Razem</span>
              <span>{formatPrice(total)}</span>
            </div>
            <button className="btn" onClick={handleCheckout}>
              Przejdź do zamówienia
            </button>
            <button className="link-btn" onClick={clear}>
              Wyczyść koszyk
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
