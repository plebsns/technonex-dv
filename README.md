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

Projekt je připravený na GitHub Pages. Po pushnutí změn do větve `main` workflow v `.github/workflows/deploy.yml` sestaví Vite aplikaci a publikuje adresář `dist`. V repozitáři otevři **Settings → Pages** a jako zdroj vyber **GitHub Actions**, pokud to už není nastavené.

## Aktuální stav

Aktuálně je hotové pouze základní dashboard UI, responzivní layout, animace vstupu karet a filtrování seznamu modulů. Názvy modulů nejsou hotové aplikace.

## Plán platformy

ElectroCalc · Circuit Studio · Arduino & ESP Studio · PLC & Automation · Robotics Lab · SCADA & IoT · PCB Designer · Signal Analyzer · AI Engineering · Engineering Academy.

Přihlášení, synchronizace dat, databáze, zabezpečená administrace, reálné simulace a připojení hardwaru vyžadují navazující backendové služby a budou implementovány samostatně. Heslo ani oprávnění nesmí být chráněné pouze kódem v prohlížeči.
