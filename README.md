# Elektronic-Service

Polska strona warsztatu w Komornikach. Katalog `docs/` zawiera statyczny serwis gotowy do publikacji. Strona działa bez CMS, bazy danych i zewnętrznych bibliotek JavaScript.

## Podgląd

- Adres testowy [pilivpp.github.io/elektronic-service](https://pilivpp.github.io/elektronic-service/).
- GitHub Pages publikuje zawartość `/docs` z gałęzi `main`. Publiczne są wszystkie pliki w tym katalogu.
- Wersja testowa zawiera `noindex, nofollow`. To wskazówka dla wyszukiwarek. Każdy z adresem może otworzyć stronę.
- Dane kontaktowe prowadzą do warsztatu. Telefon otwiera aplikację do połączeń, e-mail tworzy szkic w programie pocztowym, a dojazd otwiera Mapy Google. Strona nie wysyła formularzy i nie zapisuje rezerwacji.

## Praca lokalna

Wymagany jest Node.js 18 lub nowszy. Generator i testy korzystają z wbudowanych modułów Node.js. Do uruchomienia przykładowego serwera przyda się Python 3.

```sh
npm run build
npm test
python -m http.server 4173 --bind 127.0.0.1 --directory docs
```

Otwórz [localhost na porcie 4173](http://127.0.0.1:4173/). Ścieżki są względne, żeby można było używać zarówno adresu projektu GitHub Pages, jak i własnej domeny.

## Edycja

- `src/data.mjs` zawiera kontakt, usługi, urządzenia, FAQ i opisy galerii.
- `src/build.mjs` zawiera szablony oraz pozostałe teksty.
- `docs/assets/site.css` i `docs/assets/site.js` odpowiadają za wygląd i interakcje. Edytuj je bezpośrednio.
- Po zmianie szablonów lub danych uruchom `npm run build` i `npm test`. Zatwierdź razem źródła i wygenerowane pliki HTML. Przy usuwaniu strony usuń też jej stary katalog z `docs`.
- Testy sprawdzają komplet stron, tytuły, metadane podglądu, odnośniki, kotwice i zasoby lokalne.

## Materiały

Podstawą oferty są strony [Elektronic-Service](https://elektronic-service.pl/), [naprawa liczników](https://elektronic-service.pl/index.php/naprawa-licznikow/) i [blokady alkoholowe](http://blokada-alkoholowa.pl/). Z tej ostatniej pochodzą ilustracje urządzeń i przykłady montażu. Dane dotyczące działania urządzeń można porównać z [instrukcją Autowatch](https://autowatch.pl/pliki/instrukcja.pdf). Informacje o procedurach można sprawdzić w [materiale Policji](https://zachodniopomorska.policja.gov.pl/sz/aktualnosci/ruch-drogowy/warto-wiedziec/50103%2CWarto-wiedziec-Blokada-alkoholowa.html).

Zdjęcia samochodu i ilustracje usług są wygenerowane. Zestawienie zawiera [opis grafik](GRAFIKI.md). Manrope jest dostarczany lokalnie na [licencji OFL](docs/assets/Manrope-LICENSE.txt).

## Przed przejściem na właściwą domenę

Potwierdź z warsztatem aktualność oferty, warunki gwarancji, adres e-mail do obsługi wszystkich zapytań, dostępność modeli i prawa do materiałów z galerii. Strona podaje zakres wyceny bez archiwalnych kwot. Wersja testowa nie zmienia DNS ani przekierowań. Przy docelowej publikacji ustaw docelowe adresy i usuń oznaczenia testowe, aktualizując też test metadanych.
