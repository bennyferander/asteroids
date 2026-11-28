# Asteroids — arcade-rekreation

En spelbar Asteroids-rekreation med svart CRT-liknande spelyta, vita wireframe-vektorer, klassisk tröghetsrörelse och en persistent topplista. Vue 3/TypeScript/Vite ligger i `frontend/`; Quarkus REST API, Hibernate Panache och Flyway ligger i `backend/`.

## Krav

- macOS med Java 21 eller senare (projektets backend kompileras för Java 21; Java 24 fungerar)
- Node.js 20 eller senare och npm
- Docker Desktop med Compose
- Maven 3.9+ (Maven Wrapper finns i projektet)

## Starta lokalt

Starta Docker Desktop och vänta tills Docker är igång. Från projektroten, starta PostgreSQL:

```sh
docker compose up -d postgres
```

Starta API:t i en terminal:

```sh
cd backend
../mvnw quarkus:dev
```

Starta frontend i en annan terminal:

```sh
cd frontend
npm install
npm run dev
```

Öppna **http://localhost:5173**. API:t finns på **http://localhost:8080**; `GET /api/scores` ger topplistan, `GET /api/scores/best` ger rekordet och `POST /api/scores` registrerar `{ "name": "ACE", "score": 1000 }`.

Pilarna eller A/D roterar, upp eller W ger thrust, mellanslag skjuter, H aktiverar riskfylld hyperspace och P pausar. Enter startar och startar om. Syntetiska arkadljud (start, skott, motor, asteroidträffar, tefat, hyperspace, extra liv, död och pulserande varningston) slås på efter första tangenttryckningen eller klicket; ljudet kan stängas av med SOUND-knappen. Spelet startar med fyra stora asteroider; följande omgångar startar med sex, åtta, tio och därefter elva. En stor tefatstyp skjuter slumpmässigt och ger 200 poäng. Hyperspace är avsiktligt riskfyllt. Lokal high score sparas i webbläsarens localStorage. Om API/databas saknas går spelet ändå att spela, och statusraden visar att leaderboard är offline.

## Tester och byggen

```sh
cd frontend && npm test && npm run build
cd ../backend && ../mvnw test && ../mvnw package
```

Frontendtester testar spelmotorns rörelse, rotation, thrust, wraparound, projektilers liv, asteroiduppdelning, poäng och tillstånd. Backendtester körs med Quarkus och H2 i minnet, så PostgreSQL behöver inte vara igång.

Produktionsbyggen: `frontend/npm run build` (filer i `frontend/dist`) och `cd backend && ../mvnw package` (Quarkus-app i `backend/target`). För API:t kan PostgreSQL-anslutning ändras med `DB_URL`, `DB_USER` och `DB_PASSWORD`.

## Databas

Flyway skapar tabell och index vid API-start. Stoppa databasen med `docker compose down`; data behålls i volymen. För att även radera lokala high scores: `docker compose down -v`.
