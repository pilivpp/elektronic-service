export const business = {
  tel: '+48601736241',
  phone: '+48 601 736 241',
  email: 'serwis@blokada-alkoholowa.pl',
  street: 'ul. Stanisława Staszica 30',
  city: '62-052 Komorniki',
  map: 'https://www.google.com/maps/dir/?api=1&destination=Stanis%C5%82awa%20Staszica%2030%2C%2062-052%20Komorniki%2C%20Polska'
}

export const services = [
  {
    slug: 'naprawa-licznikow', title: 'Naprawa liczników', photo: 'liczniki',
    intro: 'Znikające cyfry, ciemny wyświetlacz lub wskazówka, która zatrzymała się w połowie skali? Sprawdzimy, co w liczniku wymaga naprawy.',
    items: ['Wyświetlacze i brakujące piksele', 'Wskaźniki prędkości, obrotów, paliwa i temperatury', 'Podświetlenie zegarów i zasilanie licznika'],
    detail: 'Pracujemy m.in. z licznikami Audi, BMW, Mercedesa, Peugeota, Renault, Škody i Volvo. Po bezpłatnej diagnozie i wycenie licznika decydujesz o naprawie. Na wykonaną usługę i wymienione części udzielamy gwarancji.',
    tip: 'Jeśli chcesz wysłać sam licznik, skontaktuj się z nami przed demontażem. Przygotuj zdjęcie usterki oraz markę, model i rocznik pojazdu.'
  },
  {
    slug: 'diagnostyka-komputerowa', title: 'Diagnostyka komputerowa', photo: 'diagnostyka',
    intro: 'Na desce rozdzielczej pojawił się komunikat o błędzie? Odczytujemy dane ze sterowników i szukamy przyczyny usterki.',
    items: ['Odczyt i analiza kodów błędów', 'Sprawdzenie parametrów pracy podzespołów', 'Kontrola komunikacji między modułami'],
    detail: 'Porównujemy zapisane błędy z objawami w samochodzie. Sprawdzamy, w jakich warunkach występuje problem i ustalamy z Tobą, które elementy wymagają dalszych pomiarów.',
    tip: 'Zrób zdjęcie komunikatu i zapisz, kiedy się pojawia. Przyda się informacja, czy objawy występują na zimnym silniku, po rozgrzaniu czy sporadycznie.'
  },
  {
    slug: 'elektronika-samochodowa', title: 'Moduły elektroniczne', photo: 'moduly',
    intro: 'Sprawdzamy sterowniki i elektronikę nadwozia. Ustalamy, czy problem leży w samym module, zasilaniu czy instalacji samochodu.',
    items: ['Diagnostyka modułów i sterowników', 'Weryfikacja zasilania i połączeń', 'Naprawa podzespołów elektronicznych'],
    detail: 'Objawy mogą dotyczyć kilku układów jednocześnie, na przykład szyb i centralnego zamka. Na podstawie pomiarów oceniamy, czy można naprawić obecny moduł.',
    tip: 'Podaj model samochodu i opisz, które funkcje przestały działać. Wspomnij o zalaniu, wymianie akumulatora lub wcześniejszych naprawach.'
  },
  {
    slug: 'kluczyki-i-immobilizery', title: 'Kluczyki i immobilizery', photo: 'kluczyki',
    intro: 'Samochód nie rozpoznaje kluczyka lub przestał reagować na pilota? Sprawdzamy klucze i układ autoryzacji rozruchu.',
    items: ['Sprawdzenie pilotów i kluczyków', 'Dopisywanie kluczy do samochodu', 'Diagnostyka fabrycznego immobilizera'],
    detail: 'Ustalamy, czy problem dotyczy jednego kluczyka, czy połączenia z samochodem. Możliwość programowania sprawdzamy dla konkretnego modelu i rocznika.',
    tip: 'Jeśli masz zapasowy kluczyk, sprawdź jego działanie i zabierz oba komplety do warsztatu. Zapytaj telefonicznie, jakie dokumenty będą potrzebne.'
  },
  {
    slug: 'pozostale-uslugi', title: 'Pozostałe usługi', photo: 'reflektor',
    intro: 'Zajmujemy się również wyposażeniem dodatkowym, systemami multimedialnymi i diagnostyką elektroniki silnika.',
    items: ['Kody do radia, systemy audio i nawigacja', 'Diagnostyka układów Airbag i SRS', 'Diagnostyka DPF, FAP i AdBlue', 'Elektronika silnika i chip tuning', 'Lokalizatory GPS i autoalarmy', 'Doposażanie samochodów'],
    detail: 'Zakres prac zależy od wersji wyposażenia. Przed zakupem radia, modułu lub innego urządzenia sprawdź z nami, czy można je podłączyć do instalacji Twojego auta.',
    tip: 'Przygotuj markę, model, rocznik i wersję silnika. Jeśli masz już urządzenie do montażu, przyda się nazwa modelu lub zdjęcie etykiety.'
  }
]

export const devices = [
  ['autowatch','Autowatch 720TAB','Przewodowy zestaw z pamięcią zdarzeń. W pojazdach firmowych można go połączyć z systemem zarządzania flotą.','12 / 24 V'],
  ['alcoforce','Interlock AF-i1','Kompaktowy aparat AlcoForce z czujnikiem elektrochemicznym, sygnałami dźwiękowymi i przypomnieniem o kalibracji.','12 / 24 V'],
  ['lion','Lion DS-25','Ręczny moduł z podświetlanym wyświetlaczem LCD, podgrzewanym czujnikiem i pamięcią wykonanych pomiarów.','9–36 V']
]

export const questions = [
  ['Ile kosztuje blokada z montażem?', 'Koszt zależy od urządzenia, instalacji w pojeździe i tego, czy wybierzesz zakup, czy wynajem. Podaj markę, model, rocznik i planowany czas użytkowania. Zapytaj też o kalibrację, kaucję i późniejszy demontaż.'],
  ['Czy mogę wynająć urządzenie?', 'Tak. Przed wizytą potwierdź dostępność wybranego modelu oraz warunki wynajmu. Możemy też ustalić montaż urządzenia od dystrybutora.'],
  ['W jakich pojazdach można zamontować blokadę?', 'Obsługujemy samochody osobowe, busy, autobusy i pojazdy ciężarowe. Dobór zależy od sposobu rozruchu, napięcia instalacji i miejsca na aparat pomiarowy.'],
  ['Jak często umawiać kalibrację?', 'Sprawdź datę na dokumencie kalibracji. Dla opisanych urządzeń kalibrację planuje się co 12 miesięcy. Umów termin przed upływem ważności dokumentu.'],
  ['Czy sam montaż pozwala wrócić za kierownicę?', 'Nie. O zmianie sposobu wykonywania zakazu decyduje sąd. Przed rozpoczęciem jazdy potwierdź w wydziale komunikacji swoje uprawnienia i wymagane dokumenty.'],
  ['Co podać przy zgłoszeniu serwisowym?', 'Podaj model urządzenia, treść komunikatu z wyświetlacza i datę ostatniej kalibracji. Zadzwoń przed przyjazdem, żeby ustalić, czy potrzebny będzie także samochód.']
]

export const gallery = [
  ['kabina','Stanowisko kierowcy autobusu','Miejsce na aparat pomiarowy przy lewym słupku kabiny.'],
  ['uchwyt','Uchwyt przy szybie','Autowatch 720TAB w uchwycie po stronie kierowcy.'],
  ['pomiar','Aparat z ustnikiem','Ręczny moduł pomiarowy Autowatch na przewodzie.'],
  ['konsola','Montaż w konsoli środkowej','Interlock AF-i1 obok dźwigni zmiany biegów.']
]
