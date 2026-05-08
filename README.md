# PokéDex CRUD

**Namn:** Elsa Backlund

---

## Projektbeskrivning

En CRUD-applikation byggd med React och Vite som låter användaren utforska, skapa, redigera och ta bort Pokémon. Data hämtas från PokéAPI och förändringar hanteras lokalt i state.

---

## API

PokéAPI – https://pokeapi.co

---

## Instruktioner för att köra projektet

1. Navigera till projektmappen:
   ```bash
   cd pokemon-crud
   ```
2. Installera dependencies:
   ```bash
   npm install
   ```
3. Starta utvecklingsservern:
   ```bash
   npm run dev
   ```
4. Öppna webbläsaren och gå till: http://localhost:5173

---

## Implementerade features

- Hämta och visa 20 Pokémon från PokéAPI
- Skapa en egen Pokémon via formulär
- Redigera en befintlig Pokémon
- Ta bort en Pokémon
- Detaljsida för varje Pokémon
- Navigering mellan sidor med React Router DOM
- Felhantering och loading-state

---

## Begränsningar

- Data sparas inte mellan sessioner – vid sidomladdning återställs listan till API-data
- Egenskapade Pokémon får en platshållarbild om ingen bild-URL anges
