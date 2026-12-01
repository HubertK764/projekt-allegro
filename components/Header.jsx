import { useCart } from "../context/CartContext";

export default function Header({ query, onQuery, onCartOpen }) {
  const { count } = useCart();

  return (
    <header className="header">
      <div className="logo">Allegro</div>
      <input
        className="search"
        type="search"
        placeholder="Czego szukasz?"
        value={query}
        onChange={(e) => onQuery(e.target.value)}
      />
      <button className="cart-btn" onClick={onCartOpen}>
        🛒 Koszyk <span className="cart-count">{count}</span>
      </button>
    </header>
  );
}
