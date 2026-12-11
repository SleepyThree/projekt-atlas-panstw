# Atlas Państw

Atlas Państw to aplikacja internetowa do przeglądania informacji o państwach świata. Umożliwia wyszukiwanie i porównywanie państw, sprawdzanie ich szczegółów oraz zapisywanie ulubionych.

## Funkcje

- przeglądanie listy państw;
- wyszukiwanie państw po nazwie;
- filtrowanie państw według kontynentu;
- sortowanie według nazwy, populacji i powierzchni;
- wyświetlanie szczegółów wybranego państwa;
- dodawanie państw do ulubionych i usuwanie ich z tej listy;
- zapisywanie ulubionych w przeglądarce, również po odświeżeniu strony;
- porównywanie dwóch państw;
- formularz zgłaszania problemów;
- komunikaty o ładowaniu danych, błędach i braku wyników.

## Technologie

- **React** – budowanie interfejsu z mniejszych elementów i zarządzanie jego stanem.
- **React Router** – obsługa przechodzenia między podstronami.
- **JavaScript** – działanie aplikacji.
- **CSS** – wygląd strony i dostosowanie jej do różnych ekranów.
- **Vite** – uruchamianie projektu podczas pracy i przygotowanie wersji produkcyjnej.
- **REST Countries API** – pobieranie informacji o państwach.
- **JSONPlaceholder** – testowe przyjmowanie danych wysyłanych z formularza.

## Uruchomienie lokalne

Do uruchomienia projektu potrzebny jest **Node.js w wersji 22.22 lub nowszej** oraz npm.

1. Pobierz projekt z GitHuba lub sklonuj repozytorium:

   ```bash
   git clone https://github.com/SleepyThree/atlas-panstw.git
   ```

2. Otwórz folder projektu w terminalu:

   ```bash
   cd atlas-panstw
   ```

3. Zainstaluj potrzebne biblioteki:

   ```bash
   npm install
   ```

4. Skopiuj plik `.env.example` i nazwij kopię `.env.local`.
5. Otwórz `.env.local` i wpisz swój klucz REST Countries API:

   ```env
   REST_COUNTRIES_API_KEY=TWÓJ_KLUCZ_API
   ```

6. Uruchom aplikację:

   ```bash
   npm run dev
   ```

7. Otwórz adres wyświetlony w terminalu (domyślnie `http://localhost:5173`).

Plik `.env.local` zawiera prywatny klucz API i nie należy go wysyłać na GitHuba.

## Struktura projektu

```text
atlas-panstw/
├── api/
│   └── index.js                 # połączenie z REST Countries API na Vercel
├── public/                      # pliki publiczne, np. ikony
├── screenshots/                 # zrzuty ekranu aplikacji
├── src/
│   ├── components/              # wspólne elementy interfejsu
│   ├── context/                 # stan ulubionych państw
│   ├── data/                    # pobieranie i przygotowanie danych
│   ├── hooks/                   # własne hooki React
│   ├── pages/                   # podstrony aplikacji
│   ├── App.css                   # style aplikacji
│   ├── index.css                 # podstawowe style
│   └── main.jsx                  # start aplikacji i konfiguracja tras
├── .env.example                 # przykład konfiguracji klucza API
├── package.json                 # zależności i polecenia projektu
├── vite.config.js               # konfiguracja Vite i lokalnego połączenia API
└── vercel.json                  # konfiguracja publikacji na Vercel
```

## Najważniejsze komponenty

- **`Layout`** – wspólny układ podstron, zawiera nawigację i miejsce na wyświetlaną stronę.
- **`Navigation`** – menu do przechodzenia między częściami aplikacji.
- **`CountryList`** – wyświetla listę państw na podstawie przekazanych danych.
- **`CountryCard`** – pokazuje pojedyncze państwo i umożliwia przejście do jego szczegółów lub dodanie go do ulubionych. Przykład: `<CountryCard country={country} />`.
- **`FavoritesContext`** – przechowuje listę ulubionych i udostępnia ją różnym podstronom. Zapisuje ją również w `localStorage`.
- **`useCountries`** – pobiera listę państw i przechowuje informację o danych, ładowaniu oraz ewentualnym błędzie.
- **`Home`** – strona główna z listą, wyszukiwaniem, filtrowaniem i sortowaniem.
- **`CountryDetails`** – pokazuje szczegółowe informacje o wybranym państwie.
- **`Favorites`** – wyświetla zapisane ulubione państwa.
- **`Compare`** – pozwala wybrać dwa państwa i zestawić ich informacje.
- **`ReportError`** – formularz zgłaszania problemów z prostą walidacją danych.

## Schemat działania komponentów

```mermaid
flowchart TD
    A[main.jsx] --> B[FavoritesProvider]
    B --> C[Router]
    C --> D[Layout]
    D --> E[Navigation]
    D --> F[Podstrony]
    F --> G[Home]
    F --> H[CountryDetails]
    F --> I[Favorites]
    F --> J[Compare]
    F --> K[ReportError]
    G --> L[CountryList]
    L --> M[CountryCard]
    G --> N[useCountries]
    I --> N
    J --> N
    N --> O[countries.js]
    O --> P[REST Countries API]
    M --> Q[FavoritesContext]
    H --> Q
    I --> Q
    K --> R[JSONPlaceholder]
```

## API i formularz

Informacje o państwach są pobierane z **REST Countries API** metodą GET. Aplikacja pobiera dane partiami, a następnie przygotowuje je do wyświetlenia.

Podczas pracy lokalnej zapytania przechodzą przez proxy skonfigurowane w `vite.config.js`. Po publikacji na Vercel obsługuje je plik `api/index.js`. Klucz API jest przechowywany w zmiennej środowiskowej `REST_COUNTRIES_API_KEY`.

Formularz zgłaszania problemów sprawdza, czy tytuł, adres e-mail i opis zostały poprawnie wypełnione. Następnie wysyła dane metodą POST do **JSONPlaceholder**. Jest to usługa testowa – zgłoszenia nie są zapisywane jako prawdziwe zgłoszenia w bazie danych.

## Trudniejsze elementy

- **Pobieranie danych:** odpowiedź API trzeba było przygotować do jednolitej postaci, aby komponenty mogły wygodnie korzystać z informacji o państwach. Zostało to zrobione w `countries.js`.
- **Ulubione na różnych podstronach:** lista ulubionych jest potrzebna w kilku miejscach, dlatego została udostępniona przez Context API. `localStorage` pozwala zachować ją po ponownym otwarciu strony.
- **Wyszukiwanie i sortowanie:** lista zmienia się zależnie od wpisanej nazwy, wybranego kontynentu i sposobu sortowania. Do obliczania przefiltrowanych wyników używany jest `useMemo`.
- **Ładowanie i błędy:** aplikacja pokazuje użytkownikowi informację podczas pobierania danych oraz komunikat, gdy pobranie się nie powiedzie.

## Znane ograniczenia

- Formularz korzysta z JSONPlaceholder, więc wysłane zgłoszenia mają charakter testowy i nie są trwale zapisywane.
- Do pobierania danych z REST Countries API potrzebny jest klucz API.

## Zrzuty ekranu

### Strona główna

![Strona główna](screenshots/strona-glowna.png)

### Szczegóły państwa

![Szczegóły państwa](screenshots/szczegoly-panstwa.png)

## Sprawdzenie projektu

Aby sprawdzić kod i przygotować wersję produkcyjną, uruchom:

```bash
npm run lint
npm run build
```

## Linki

- **Repozytorium GitHub:** https://github.com/SleepyThree/atlas-panstw

## Możliwości rozwoju

W przyszłości można dodać mapę świata, więcej informacji o państwach oraz prawdziwy system zapisywania zgłoszeń.
