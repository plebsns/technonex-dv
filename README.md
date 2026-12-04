# TECHNEX — Engineering Workspace

Vývojový základ platformy pro elektrotechniku, embedded vývoj, automatizaci a robotiku.

## Spuštění lokálně

```bash
npm install
npm run dev
```

Kontrola a produkční build:

```bash
npm run typecheck
npm run build
npm run preview
```

## Nasazení

Projekt se publikuje výhradně přes workflow `.github/workflows/deploy.yml`, které sestaví Vite aplikaci a nasadí adresář `dist`. V **Settings → Pages → Build and deployment → Source** musí být vybráno **GitHub Actions** (ne `Deploy from a branch`). Vite používá základní cestu `/technonex-dv/` pro projektovou adresu GitHub Pages.

## Aktuální stav

Aktuálně je hotové pouze základní dashboard UI, responzivní layout, animace vstupu karet a filtrování seznamu modulů. Názvy modulů nejsou hotové aplikace.

## Plán platformy

ElectroCalc · Circuit Studio · Arduino & ESP Studio · PLC & Automation · Robotics Lab · SCADA & IoT · PCB Designer · Signal Analyzer · AI Engineering · Engineering Academy.

Přihlášení, synchronizace dat, databáze, zabezpečená administrace, reálné simulace a připojení hardwaru vyžadují navazující backendové služby a budou implementovány samostatně. Heslo ani oprávnění nesmí být chráněné pouze kódem v prohlížeči.
