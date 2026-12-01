// Każdy produkt:
//  id         – unikalny, używany też w nazwach plików ze zdjęciami
//  category   – id z categories.js
//  price      – cena w złotych
//  imageCount – ile zdjęć dodasz (pliki: public/images/products/<id>-1.jpg, <id>-2.jpg ...)

export const PRODUCTS = [
  // ---- Elektronika ----
  {
    id: "laptop-ideapad",
    name: "Laptop 15,6\" Ideapad 8 GB / 512 GB SSD",
    category: "elektronika",
    price: 2899,
    imageCount: 2,
    description:
      "Wydajny laptop do pracy i nauki. Ekran Full HD IPS, szybki dysk SSD 512 GB, 8 GB RAM oraz bateria wystarczająca na cały dzień pracy. Lekka obudowa, idealna do noszenia na co dzień.",
  },
  {
    id: "sluchawki-bluetooth",
    name: "Słuchawki bezprzewodowe z ANC",
    category: "elektronika",
    price: 249,
    imageCount: 2,
    description:
      "Słuchawki nauszne z aktywną redukcją szumów, Bluetooth 5.3 i czasem pracy do 40 godzin. Wygodne poduszki oraz wbudowany mikrofon do rozmów.",
  },
  {
    id: "smartfon-galaxy",
    name: "Smartfon 6,5\" 128 GB 5G",
    category: "elektronika",
    price: 1599,
    imageCount: 3,
    description:
      "Smartfon z jasnym ekranem AMOLED 120 Hz, aparatem 50 Mpx i szybkim ładowaniem 45 W. Obsługa sieci 5G oraz dual SIM.",
  },
  {
    id: "monitor-27",
    name: "Monitor 27\" QHD 165 Hz",
    category: "elektronika",
    price: 799,
    imageCount: 2,
    description:
      "Monitor gamingowy z matrycą IPS, rozdzielczością 2560x1440 i odświeżaniem 165 Hz. Czas reakcji 1 ms oraz regulacja wysokości podstawy.",
  },

  // ---- Moda ----
  {
    id: "kurtka-zimowa",
    name: "Kurtka zimowa męska z kapturem",
    category: "moda",
    price: 349,
    imageCount: 2,
    description:
      "Ciepła, wiatroodporna kurtka z ociepleniem syntetycznym. Odpinany kaptur, dwie kieszenie zapinane na zamek i regulowane mankiety.",
  },
  {
    id: "jeansy-meskie",
    name: "Jeansy męskie slim fit",
    category: "moda",
    price: 159,
    imageCount: 2,
    description:
      "Klasyczne jeansy o dopasowanym kroju z dodatkiem elastanu dla wygody. Dostępne w kilku rozmiarach, ciemny granatowy kolor.",
  },
  {
    id: "sneakersy-unisex",
    name: "Sneakersy unisex białe",
    category: "moda",
    price: 299,
    imageCount: 3,
    description:
      "Wygodne buty sportowe na co dzień. Skórzana cholewka, amortyzująca podeszwa i uniwersalny biały kolor pasujący do każdej stylizacji.",
  },
  {
    id: "plecak-miejski",
    name: "Plecak miejski 25 l z USB",
    category: "moda",
    price: 129,
    imageCount: 2,
    description:
      "Wodoodporny plecak z przegrodą na laptopa 15,6\", portem USB do ładowania telefonu i wygodnymi, wyprofilowanymi szelkami.",
  },

  // ---- Dom i ogród ----
  {
    id: "odkurzacz-pionowy",
    name: "Odkurzacz pionowy bezprzewodowy",
    category: "dom-ogrod",
    price: 899,
    imageCount: 2,
    description:
      "Lekki odkurzacz akumulatorowy z mocnym silnikiem i filtrem HEPA. Czas pracy do 60 minut, możliwość zamiany w odkurzacz ręczny.",
  },
  {
    id: "zestaw-garnkow",
    name: "Zestaw garnków 8 elementów",
    category: "dom-ogrod",
    price: 389,
    imageCount: 2,
    description:
      "Komplet garnków ze stali nierdzewnej ze szklanymi pokrywkami. Wielowarstwowe dno równomiernie rozprowadza ciepło, odpowiedni do każdego typu kuchenek, także indukcyjnych.",
  },
  {
    id: "kosiarka-elektryczna",
    name: "Kosiarka elektryczna 1600 W",
    category: "dom-ogrod",
    price: 549,
    imageCount: 2,
    description:
      "Kosiarka z szerokością koszenia 38 cm, regulacją wysokości cięcia w 5 pozycjach i koszem na trawę o pojemności 40 l.",
  },
  {
    id: "lampa-led",
    name: "Lampa biurkowa LED",
    category: "dom-ogrod",
    price: 79,
    imageCount: 1,
    description:
      "Regulowana lampa LED z trzema trybami barwy światła i płynnym ściemnianiem. Elastyczne ramię i wbudowany port USB.",
  },

  // ---- Supermarket ----
  {
    id: "kawa-ziarnista",
    name: "Kawa ziarnista 1 kg Arabica",
    category: "supermarket",
    price: 69,
    imageCount: 1,
    description:
      "Aromatyczna kawa ze 100% ziaren arabiki. Średnio palona, o słodkim smaku z nutami czekolady i orzechów.",
  },
  {
    id: "herbata-zestaw",
    name: "Zestaw herbat 6 smaków",
    category: "supermarket",
    price: 39,
    imageCount: 1,
    description:
      "Elegancki zestaw 120 torebek herbaty: czarna, zielona, owocowa, miętowa, jaśminowa i rooibos. Świetny pomysł na prezent.",
  },
  {
    id: "oliwa-extra",
    name: "Oliwa z oliwek extra virgin 1 l",
    category: "supermarket",
    price: 45,
    imageCount: 1,
    description:
      "Tłoczona na zimno oliwa z pierwszego tłoczenia. Idealna do sałatek, pieczywa i dań na zimno.",
  },
  {
    id: "czekolada-box",
    name: "Zestaw czekolad premium 6 szt.",
    category: "supermarket",
    price: 29,
    imageCount: 1,
    description:
      "Kolekcja sześciu tabliczek czekolady deserowej i mlecznej z różnymi dodatkami: orzechy, malina, sól morska, karmel.",
  },

  // ---- Dziecko ----
  {
    id: "klocki-konstrukcyjne",
    name: "Klocki konstrukcyjne 500 elementów",
    category: "dziecko",
    price: 199,
    imageCount: 2,
    description:
      "Duży zestaw kolorowych klocków rozwijających kreatywność i zdolności manualne. Pasują do popularnych systemów klocków, wiek 6+.",
  },
  {
    id: "wozek-spacerowy",
    name: "Wózek spacerowy lekki",
    category: "dziecko",
    price: 1299,
    imageCount: 3,
    description:
      "Składany jedną ręką wózek spacerowy z regulowanym oparciem, dużym daszkiem i amortyzowanymi kołami. Waga zaledwie 7 kg.",
  },
  {
    id: "pluszowy-mis",
    name: "Pluszowy miś 60 cm",
    category: "dziecko",
    price: 59,
    imageCount: 1,
    description:
      "Miękki, przytulny miś z hipoalergicznego pluszu. Można prać w pralce w temperaturze 30°C.",
  },
  {
    id: "puzzle-dzieciece",
    name: "Puzzle dziecięce 100 elementów",
    category: "dziecko",
    price: 35,
    imageCount: 1,
    description:
      "Kolorowe puzzle z bajkowym motywem, wykonane z grubej, wytrzymałej tektury. Doskonałe dla dzieci od 5 lat.",
  },

  // ---- Uroda ----
  {
    id: "perfumy-damskie",
    name: "Woda perfumowana damska 50 ml",
    category: "uroda",
    price: 259,
    imageCount: 2,
    description:
      "Elegancki kwiatowo-owocowy zapach o nutach jaśminu, brzoskwini i białego piżma. Trwały i intensywny.",
  },
  {
    id: "suszarka-do-wlosow",
    name: "Suszarka do włosów 2200 W jonizacja",
    category: "uroda",
    price: 189,
    imageCount: 2,
    description:
      "Profesjonalna suszarka z funkcją jonizacji, trzema temperaturami i dwiema prędkościami nadmuchu. Dołączona dyfuzor i koncentrator.",
  },
  {
    id: "zestaw-kosmetykow",
    name: "Zestaw kosmetyków do pielęgnacji twarzy",
    category: "uroda",
    price: 119,
    imageCount: 2,
    description:
      "Krem na dzień i na noc, serum z witaminą C oraz żel do mycia twarzy. Dla każdego typu cery.",
  },

  // ---- Sport i turystyka ----
  {
    id: "rower-gorski",
    name: "Rower górski 29\" 21 biegów",
    category: "sport",
    price: 1899,
    imageCount: 3,
    description:
      "Rower MTB z aluminiową ramą, amortyzowanym widelcem i hamulcami tarczowymi. Przerzutki 21-biegowe, koła 29 cali.",
  },
  {
    id: "namiot-3os",
    name: "Namiot turystyczny 3-osobowy",
    category: "sport",
    price: 449,
    imageCount: 2,
    description:
      "Lekki, wodoodporny namiot z dwoma wejściami i przedsionkiem na bagaż. Szybki montaż, waga 3,2 kg.",
  },
  {
    id: "hantle-regulowane",
    name: "Hantle regulowane 2 x 20 kg",
    category: "sport",
    price: 229,
    imageCount: 1,
    description:
      "Zestaw hantli z regulowanym obciążeniem i antypoślizgowymi uchwytami. Praktyczne do treningu w domu.",
  },
  {
    id: "buty-trekkingowe",
    name: "Buty trekkingowe wodoodporne",
    category: "sport",
    price: 399,
    imageCount: 2,
    description:
      "Solidne buty w góry z membraną wodoodporną i podeszwą o doskonałej przyczepności. Wzmocniona pięta i palce.",
  },

  // ---- Motoryzacja ----
  {
    id: "olej-silnikowy",
    name: "Olej silnikowy 5W-30 5 l",
    category: "motoryzacja",
    price: 189,
    imageCount: 1,
    description:
      "Syntetyczny olej silnikowy o niskim współczynniku tarcia. Zapewnia czystość silnika i długą żywotność układu.",
  },
  {
    id: "kamera-samochodowa",
    name: "Wideorejestrator Full HD z GPS",
    category: "motoryzacja",
    price: 249,
    imageCount: 2,
    description:
      "Kamera samochodowa z nagrywaniem w Full HD, wbudowanym GPS-em, czujnikiem zderzenia i trybem parkingowym.",
  },
  {
    id: "opony-zimowe",
    name: "Opony zimowe 205/55 R16 komplet 4 szt.",
    category: "motoryzacja",
    price: 1099,
    imageCount: 2,
    description:
      "Komplet czterech opon zimowych zapewniających doskonałą przyczepność na śniegu i mokrej nawierzchni. Niski opór toczenia.",
  },
];
