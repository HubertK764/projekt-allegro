import { getPlaceholder } from "../utils/images";

// <img> z automatycznym fallbackiem, gdy plik ze zdjęciem nie istnieje.
// Pozostałe propsy (np. onClick) trafiają do <img>.
export default function ProductImage({ product, src, alt, className, ...rest }) {
  const placeholder = getPlaceholder(product);
  return (
    <img
      {...rest}
      className={className}
      src={src}
      alt={alt ?? product.name}
      loading="lazy"
      onError={(e) => {
        if (e.currentTarget.src !== placeholder) {
          e.currentTarget.src = placeholder;
        }
      }}
    />
  );
}
