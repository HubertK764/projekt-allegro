# Sklepik

Prosty sklep internetowy w React (Vite) wzorowany na Allegro.

## Funkcje

- 30 produktów w 8 kategoriach
- Koszyk (dodawanie, zmiana ilości, usuwanie, zapamiętywany w `localStorage`)
- Filtrowanie po kategorii i po cenie (od / do), wyszukiwarka i sortowanie
- Podgląd produktu z opisem i galerią zdjęć

## Uruchomienie

```bash
npm install
npm run dev
```

Build produkcyjny: `npm run build`.

## Jak dodać zdjęcia

Wrzuć pliki do `public/images/products/`. Nazwa pliku to `ID-NUMER.jpg`, np.:

```
public/images/products/laptop-ideapad-1.jpg
public/images/products/laptop-ideapad-2.jpg
```

ID każdego produktu znajdziesz w `src/data/products.js`. Liczbę zdjęć danego
produktu ustawiasz polem `imageCount`. Gdy pliku brakuje, wyświetla się
zastępcza grafika z ikoną kategorii.

## Struktura

```
src/
  data/         kategorie i produkty
  context/      koszyk (React Context + useReducer)
  components/   Header, Filters, ProductCard, ProductGrid, ProductModal, CartDrawer
  utils/        formatowanie ceny, obsługa zdjęć
public/images/products/   tutaj trafiają zdjęcia
```
