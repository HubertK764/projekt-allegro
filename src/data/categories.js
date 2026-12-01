export const CATEGORIES = [
  { id: "elektronika", name: "Elektronika", icon: "💻" },
  { id: "moda", name: "Moda", icon: "👕" },
  { id: "dom-ogrod", name: "Dom i ogród", icon: "🏡" },
  { id: "supermarket", name: "Supermarket", icon: "🛒" },
  { id: "dziecko", name: "Dziecko", icon: "🧸" },
  { id: "uroda", name: "Uroda", icon: "💄" },
  { id: "sport", name: "Sport i turystyka", icon: "🚴" },
  { id: "motoryzacja", name: "Motoryzacja", icon: "🚗" },
];

export const getCategory = (id) => CATEGORIES.find((c) => c.id === id);
