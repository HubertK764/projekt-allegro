import { getCategory } from "../data/categories";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/format";
import { getProductImages } from "../utils/images";
import ProductImage from "./ProductImage";

export default function ProductCard({ product, onOpen }) {
  const { addItem } = useCart();
  const [cover] = getProductImages(product);

  return (
    <article className="card">
      <ProductImage
        className="card-img"
        product={product}
        src={cover}
        onClick={() => onOpen(product)}
      />
      <div className="card-body">
        <span className="card-cat">{getCategory(product.category)?.name}</span>
        <h3 className="card-title" onClick={() => onOpen(product)}>
          {product.name}
        </h3>
        <div className="card-price">{formatPrice(product.price)}</div>
        <button className="btn" onClick={() => addItem(product)}>
          Dodaj do koszyka
        </button>
      </div>
    </article>
  );
}
