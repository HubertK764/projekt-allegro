import { useMemo, useState } from "react";
import { PRODUCTS } from "./data/products";
import Header from "./components/Header";
import Filters from "./components/Filters";
import ProductGrid from "./components/ProductGrid";
import ProductModal from "./components/ProductModal";
import CartDrawer from "./components/CartDrawer";

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("default");
  const [selected, setSelected] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);

  // ile produktów w każdej kategorii (do licznika w filtrach)
  const counts = useMemo(() => {
    const result = {};
    PRODUCTS.forEach((p) => {
      result[p.category] = (result[p.category] ?? 0) + 1;
    });
    return result;
  }, []);

  const visible = useMemo(() => {
    const min = minPrice === "" ? 0 : Number(minPrice);
    const max = maxPrice === "" ? Infinity : Number(maxPrice);
    const q = query.trim().toLowerCase();

    const list = PRODUCTS.filter(
      (p) =>
        (category === "all" || p.category === category) &&
        p.price >= min &&
        p.price <= max &&
        (q === "" || p.name.toLowerCase().includes(q))
    );

    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name, "pl"));
    return list;
  }, [query, category, minPrice, maxPrice, sort]);

  const resetFilters = () => {
    setCategory("all");
    setMinPrice("");
    setMaxPrice("");
    setSort("default");
    setQuery("");
  };

  return (
    <>
      <Header query={query} onQuery={setQuery} onCartOpen={() => setCartOpen(true)} />

      <main className="layout">
        <Filters
          category={category}
          onCategory={setCategory}
          minPrice={minPrice}
          maxPrice={maxPrice}
          onMinPrice={setMinPrice}
          onMaxPrice={setMaxPrice}
          sort={sort}
          onSort={setSort}
          onReset={resetFilters}
          counts={counts}
          total={PRODUCTS.length}
        />

        <section>
          <p className="results-info">Znaleziono: {visible.length} produktów</p>
          <ProductGrid products={visible} onOpen={setSelected} />
        </section>
      </main>

      {selected && (
        <ProductModal product={selected} onClose={() => setSelected(null)} />
      )}
      {cartOpen && <CartDrawer onClose={() => setCartOpen(false)} />}
    </>
  );
}
