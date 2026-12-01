import { CATEGORIES } from "../data/categories";

export default function Filters({
  category,
  onCategory,
  minPrice,
  maxPrice,
  onMinPrice,
  onMaxPrice,
  sort,
  onSort,
  onReset,
  counts,
  total,
}) {
  return (
    <aside className="filters">
      <h3>Kategoria</h3>
      <ul className="cat-list">
        <li>
          <button
            className={`cat-btn ${category === "all" ? "active" : ""}`}
            onClick={() => onCategory("all")}
          >
            <span>Wszystkie</span>
            <small>{total}</small>
          </button>
        </li>
        {CATEGORIES.map((c) => (
          <li key={c.id}>
            <button
              className={`cat-btn ${category === c.id ? "active" : ""}`}
              onClick={() => onCategory(c.id)}
            >
              <span>
                {c.icon} {c.name}
              </span>
              <small>{counts[c.id] ?? 0}</small>
            </button>
          </li>
        ))}
      </ul>

      <h3>Cena (zł)</h3>
      <div className="price-row">
        <input
          type="number"
          min="0"
          placeholder="od"
          value={minPrice}
          onChange={(e) => onMinPrice(e.target.value)}
        />
        <span>–</span>
        <input
          type="number"
          min="0"
          placeholder="do"
          value={maxPrice}
          onChange={(e) => onMaxPrice(e.target.value)}
        />
      </div>

      <h3>Sortowanie</h3>
      <select
        className="sort-select"
        value={sort}
        onChange={(e) => onSort(e.target.value)}
      >
        <option value="default">Domyślnie</option>
        <option value="price-asc">Cena: od najniższej</option>
        <option value="price-desc">Cena: od najwyższej</option>
        <option value="name">Nazwa A–Z</option>
      </select>

      <button className="reset-btn" onClick={onReset}>
        Wyczyść filtry
      </button>
    </aside>
  );
}
