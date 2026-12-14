# MATCHGLASS

[Terms of Service](TERMS.md) · [Privacy Policy](PRIVACY.md) · [Player opt-in plan](OPT_IN.md)

A standalone Windows VALORANT performance tracker prototype. The app currently runs entirely on clearly labeled sample data. It has no overlay, reads no game memory or files, and sends no Riot API requests.

## Run

Install Node.js 20+ and Rust with the Windows MSVC toolchain, plus the [Tauri Windows prerequisites](https://v2.tauri.app/start/prerequisites/). Then:

```powershell
npm install
npm run check
npm run tauri dev
```

To build installers:

```powershell
npm run tauri build
```

The built NSIS and MSI packages appear under `src-tauri/target/release/bundle/`.

To build without a local Rust toolchain, run the **Build Windows installer** workflow in GitHub Actions. Its `MATCHGLASS-Windows-installer` artifact contains the Windows setup `.exe`. The installer is unsigned, and the app still uses demo data.

For a browser preview of the frontend, use `npm run dev` and open `http://127.0.0.1:1420`.

## Current features

- Interactive dashboard with sample rank trends, performance metrics, and match table.
- Match history filters and round reports; analytics, agent/map breakdowns, opt-in demo player search, favorites, and local settings.
- Match History can import an authorized Riot match-detail JSON response for the specified PUUID. Imported matches stay in memory for the current session and do not replace demo data on other pages.
- Compact layout and reduced motion options. Settings and favorites are stored in browser/WebView local storage.
- Match companion explains the unavailable lobby API and offers a manual demo check.

## Riot integration status

No production API key or Riot Sign On client has been approved for this project. A developer key does not grant VALORANT API access. Riot's VALORANT API requires an approved production product, and player data display requires opt-in. The current rank, RR, peak rank, and sample match data are demonstrations only. Live account search, leaderboards, match polling, secure token storage, and automatic post-match updates must be implemented after Riot approval. No Riot endpoint has been invented or called by this build.

To try the importer, open **Match History**, enter the PUUID of the account that authorized the data, and choose a JSON file containing one Riot `VAL-MATCH-V1` match-detail response or an array of them. Only Competitive and Unrated matches are accepted. Do not enter an API key in the app or commit it to this repository. Agent names and act names require the official content catalog; imported reports currently show agent IDs and `Unknown act`.

For a production application, register MATCHGLASS in the [Riot Developer Portal](https://developer.riotgames.com/). Riot asks for a testable user flow and a link to a working site or prototype. The eventual design needs a server for production credentials and Riot Sign On, player opt-in and revocation, then a client connection to that server. Keep the production key and RSO client secret off the desktop app.

Official references: [VALORANT API](https://developer.riotgames.com/docs/valorant), [VALORANT developer policy](https://support-developer.riotgames.com/hc/en-us/articles/22698769097107-VALORANT).

## Network connections

The installed app makes no external network requests in demo mode or during local JSON import. During development, Vite serves the frontend from localhost. The Leaderboards page links to Riot's developer documentation only when clicked. Package installation and Tauri builds contact npm and crates.io. There is no telemetry or updater configured.

## Limitations

KAST, weapon and side splits, startup/tray integration, resource monitoring, secure automatic updates, and live API integration are not shipped. CPU and RAM targets need benchmarking on a packaged Windows build. The demo's round values are illustrative and labeled in reports.
