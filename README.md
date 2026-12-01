sklepik:
folder public/images/products - tutaj znajdują się zdjęcia


src/
  data/         kategorie i produkty
  context/      koszyk (React Context + useReducer)
  components/   Header, Filters, ProductCard, ProductGrid, ProductModal, CartDrawer
  utils/        formatowanie ceny, obsługa zdjęć



  Uruchomienie:
npm install
npm run dev
opis:
30 produktów w 8 kategoriach
Koszyk (dodawanie, zmiana ilości, usuwanie, zapamiętywany w localStorage)
Filtrowanie po kategorii i po cenie (od / do), wyszukiwarka i sortowanie
Podgląd produktu z opisem i galerią zdjęć

Jakby co jest za mało dodanych zdjęć, jest tylko część