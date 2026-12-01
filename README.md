# Arsenal Match Center

An unofficial, mobile-first Progressive Web App (PWA) for following Arsenal FC. Built as a full-stack software engineering portfolio project, it brings fixtures, results, league standings, squad information, match details and push notifications into a single installable application.

**[Open the live app](https://arsenal-match-center.vercel.app)** · **[View the source code](https://github.com/Yisihaq01/arsenal-app)**

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-installable-5A0FC8)

## Features

| Feature | Description |
| --- | --- |
| Match center | Next match, kickoff countdown, match status and recent head-to-head history |
| Fixtures and results | Up to ten upcoming fixtures and ten recent completed matches, subject to provider coverage |
| Match details | Scores, lineups, timelines and statistics where provider data is available |
| Live updates | Match-detail polling at 15-second intervals while enabled |
| League table | Premier League standings with Arsenal highlighted |
| Squad | First-team roster, positions and shirt numbers where provided |
| Web Push | Opt-in kickoff, goal and full-time notifications |
| Calendar export | Download upcoming fixtures as an `.ics` file |
| Widget view | Compact next-match display at `/widget` |
| PWA | Home-screen installation, standalone display and an offline fallback |
| Responsive UI | System light/dark themes, mobile safe-area spacing, loading skeletons, empty states and retryable route errors |

## Technology stack

| Layer | Technologies |
| --- | --- |
| Application | Next.js 16.3.5 (App Router), React 19, TypeScript |
| Interface | Tailwind CSS 4, shadcn/ui, Lucide icons |
| Football data | football-data.org v4, TheSportsDB v1 |
| Persistence | Turso (libSQL/SQLite), Drizzle ORM |
| Notifications | Web Push API, VAPID, service worker, `web-push` |
| Scheduling | cron-job.org |
| Calendar | `ics` |
| Deployment | Vercel, GitHub, pnpm |

## System architecture

```mermaid
flowchart TD
    U[Browser / Installed PWA] --> N[Next.js application on Vercel]
    N --> C[Server-side API adapters and cache]
    C --> F[football-data.org]
    C --> S[TheSportsDB]
    U --> M[Match polling and subscription endpoints]
    M --> C
    M --> D[(Turso / Drizzle)]
    J[cron-job.org] --> R[Authenticated notification route]
    R --> C
    R --> D
    R --> P[Web Push service]
    P --> W[Browser service worker]
    W --> U
```

football-data.org is the primary source for matches, standings, squads and head-to-head records. TheSportsDB supplements match details with lineups, event timelines and statistics when available. The adapters normalize provider responses into shared TypeScript models, keeping data-fetching logic separate from UI components.

### Caching and live updates

- Normal upstream requests use a 300-second revalidation interval.
- Live requests use a 15-second revalidation interval.
- Match-detail polling uses a 15-second interval when enabled and stops at terminal match statuses.
- Cache tags group fixtures, results, standings, squads and individual matches.

Polling intervals describe application behavior, not a guarantee of real-time upstream data. Provider delays and rate limits can affect freshness.

### Push notifications

```mermaid
sequenceDiagram
    participant B as Browser / PWA
    participant A as Next.js API
    participant D as Turso
    participant C as cron-job.org
    participant F as football-data.org
    participant W as Web Push
    B->>A: Subscribe with browser permission
    A->>D: Store subscription
    C->>A: GET /api/cron/notify (Bearer token)
    A->>F: Retrieve relevant match
    A->>D: Read previous match state
    A->>A: Detect kickoff, score increase or full time
    opt New event detected
        A->>W: Send notification
        W-->>B: Service worker displays notification
    end
    A->>D: Save latest match state
```

The scheduled job is configured externally to run every minute. Match tracking begins near kickoff; the first observation establishes a baseline rather than producing a notification. Stored match state is used to detect changes, and expired push subscriptions are removed when delivery returns HTTP 404 or 410.

### Database

| Table | Purpose |
| --- | --- |
| `push_subscriptions` | Stores push endpoints, subscription keys and creation timestamps |
| `match_state` | Stores the latest observed match status, score and update timestamp |

## Run locally

### Prerequisites

- Node.js 22 LTS recommended (Next.js 16 requires Node.js 20.9 or newer)
- pnpm
- A football-data.org API token
- A Turso database and authentication token
- VAPID keys for Web Push

### 1. Clone and install

```bash
git clone https://github.com/Yisihaq01/arsenal-app.git
cd arsenal-app
pnpm install --frozen-lockfile
```

### 2. Configure environment variables

Copy `.env.local.example` to `.env.local`. On Windows PowerShell:

```powershell
Copy-Item .env.local.example .env.local
```

On macOS/Linux:

```bash
cp .env.local.example .env.local
```

Replace all placeholders with your own values:

```dotenv
FOOTBALL_DATA_TOKEN=your_football_data_token
TURSO_DATABASE_URL=libsql://your-database.turso.io
TURSO_AUTH_TOKEN=your_turso_auth_token
NEXT_PUBLIC_VAPID_KEY=your_vapid_public_key
VAPID_PRIVATE_KEY=your_vapid_private_key
VAPID_SUBJECT=mailto:you@example.com
CRON_SECRET=your_random_secret
```

`ARSENAL_TEAM_ID` is optional and defaults to `57`. TheSportsDB adapter uses its public V1 test key in the source; no API-Football key is required.

Generate VAPID keys if needed:

```bash
pnpm exec web-push generate-vapid-keys
```

Generate a random cron secret:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Never commit `.env.local`, database credentials, private VAPID keys or the cron secret. Only the VAPID public key is intended for the browser.

### 3. Initialize the database

Create a development database in [Turso](https://turso.tech/) and configure its URL and token. Apply the schema to that database:

```bash
pnpm exec drizzle-kit push
```

Check the target database before applying schema changes.

### 4. Start the application

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Validate the build

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
pnpm start
```

## Application routes

| Route | Purpose |
| --- | --- |
| `/` | Match center |
| `/fixtures` | Upcoming fixtures |
| `/results` | Recent results |
| `/table` | Premier League standings |
| `/squad` | First-team squad |
| `/match/[id]` | Individual match details |
| `/widget` | Compact next-match view |
| `/offline` | Offline fallback |

### API routes

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/match/[id]` | Updated match data |
| GET | `/api/ical` | Fixture calendar download |
| POST | `/api/push/subscribe` | Register a push subscription |
| POST | `/api/push/unsubscribe` | Remove a push subscription |
| GET | `/api/cron/notify` | Process match-state changes; requires bearer authentication |

## Project structure

```text
arsenal-app/
├── public/
│   ├── icons/                  # PWA icons
│   └── sw.js                   # Offline fallback and push handlers
├── src/
│   ├── app/                    # Pages, API routes and web manifest
│   ├── components/             # Shared UI and match/player components
│   ├── db/                     # Drizzle schema and database client
│   ├── hooks/                  # Countdown and live polling hooks
│   └── lib/                    # Data adapters, types and cache utilities
├── .env.local.example
├── drizzle.config.ts
├── next.config.ts
├── package.json
└── pnpm-lock.yaml
```

## Install on a phone

Open the [live application](https://arsenal-match-center.vercel.app) over HTTPS.

- **iPhone/iPad:** in Safari, use Share → Add to Home Screen, then open the installed app. Web Push requires a supported iOS/iPadOS version and Home Screen installation.
- **Android:** in a supported browser, choose Install app or Add to Home screen.
- Enable notifications inside the installed app if your browser supports Web Push, then grant permission.

Offline support provides a fallback page and cached PWA assets. Live football data still requires an internet connection.

## Deployment

1. Import the GitHub repository into Vercel.
2. Configure the production environment variables from the local setup section.
3. Ensure the Turso database schema is initialized.
4. Deploy and verify the production URL.
5. Configure a cron-job.org job to send a GET request every minute to `https://your-domain/api/cron/notify` with the header `Authorization: Bearer YOUR_CRON_SECRET`.
6. Test app installation, subscription, unsubscription and match updates on supported devices.

## Known limitations

- Competition coverage depends on the football-data.org subscription tier. EFL Cup fixtures and results are not guaranteed on the free tier.
- The roster is not a live injury or suspension report; player availability is intentionally not asserted without a reliable source.
- TheSportsDB detail coverage varies by match and competition.
- The app uses periodic polling rather than a streaming sports-data feed. Updates and notifications can be delayed, missed or consolidated between observations.
- Calendar downloads are snapshots of the available fixture schedule, not a guaranteed continuously synchronized calendar subscription.
- The service worker does not provide a complete offline replica of all match data.
- Public push subscription endpoints need stronger validation, rate limiting and abuse protection before large-scale use.

## Future improvements

- Broader competition coverage and verified player availability data
- Notification preferences and stronger subscription endpoint protection
- Automated tests for provider mapping, caching and match-state transitions
- More comprehensive offline data caching
- Accessibility and performance audits on additional devices

## Data sources and acknowledgments

- [football-data.org](https://www.football-data.org/) — primary football data
- [TheSportsDB](https://www.thesportsdb.com/) — supplementary match information
- [Next.js](https://nextjs.org/), [Tailwind CSS](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/) — application and UI tooling
- [Turso](https://turso.tech/), [Drizzle ORM](https://orm.drizzle.team/), [Vercel](https://vercel.com/) and [cron-job.org](https://cron-job.org/) — infrastructure

This is an independent educational and portfolio project, not affiliated with or endorsed by Arsenal Football Club, the Premier League or the data providers. Club names, crests and third-party data remain subject to their respective owners' rights and terms. No open-source license is granted by this README; consult the repository's license, if one is added, before reusing its code.

## Author

Developed by [Yisihaq01](https://github.com/Yisihaq01) as a full-stack portfolio project.
