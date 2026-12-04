import { useState } from 'react';
import {
  Activity, ArrowUpRight, Bot, BookOpen, Cable, ChevronDown, CircuitBoard,
  Cpu, FolderKanban, Gauge, LayoutDashboard, Menu, Plus, Search, Settings2,
  ShieldCheck, Sparkles, Workflow, X, Zap,
} from 'lucide-react';

const modules = [
  { id: 'electrocalc', name: 'ElectroCalc', description: 'Výpočty, převody a návrhové kalkulace.', icon: Gauge, tag: 'NÁSTROJE', color: 'blue' },
  { id: 'circuit', name: 'Circuit Studio', description: 'Schémata, obvody a jejich simulace.', icon: CircuitBoard, tag: 'VÝVOJ', color: 'violet' },
  { id: 'arduino', name: 'Arduino & ESP Studio', description: 'Firmware, knihovny a pinouty.', icon: Cpu, tag: 'EMBEDDED', color: 'green' },
  { id: 'plc', name: 'PLC & Automation', description: 'Logika, sekvence a řízení procesů.', icon: Workflow, tag: 'AUTOMATIZACE', color: 'orange' },
  { id: 'robotics', name: 'Robotics Lab', description: 'Robotika, kinematika a 3D prostředí.', icon: Bot, tag: 'ROBOTIKA', color: 'pink' },
  { id: 'scada', name: 'SCADA & IoT', description: 'Senzory, MQTT a živé přehledy.', icon: Activity, tag: 'MONITORING', color: 'cyan' },
  { id: 'pcb', name: 'PCB Designer', description: 'Komponenty, desky a projekty.', icon: Cable, tag: 'HARDWARE', color: 'yellow' },
  { id: 'signals', name: 'Signal Analyzer', description: 'Průběhy, FFT a digitální signály.', icon: Activity, tag: 'ANALÝZA', color: 'indigo' },
  { id: 'academy', name: 'Engineering Academy', description: 'Lekce, testy a technická dokumentace.', icon: BookOpen, tag: 'VZDĚLÁVÁNÍ', color: 'teal' },
];

function App() {
  const [active, setActive] = useState('Přehled');
  const [query, setQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const filteredModules = modules.filter((module) =>
    `${module.name} ${module.description} ${module.tag}`.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Zap size={21} fill="currentColor" /></div>
          <div><strong>TECHNEX</strong><span>ENGINEERING WORKSPACE</span></div>
          <button className="icon-button mobile-close" onClick={() => setSidebarOpen(false)} aria-label="Zavřít menu"><X size={18} /></button>
        </div>
        <div className="workspace-switch"><div className="workspace-avatar">T</div><div><b>Osobní workspace</b><span>Free workspace</span></div><ChevronDown size={15} /></div>
        <div className="nav-label">WORKSPACE</div>
        <nav className="main-nav">
          <button className={active === 'Přehled' ? 'nav-item selected' : 'nav-item'} onClick={() => setActive('Přehled')}><LayoutDashboard size={18} />Přehled</button>
          <button className={active === 'Projekty' ? 'nav-item selected' : 'nav-item'} onClick={() => setActive('Projekty')}><FolderKanban size={18} />Projekty<span className="nav-count">0</span></button>
          <button className={active === 'Moduly' ? 'nav-item selected' : 'nav-item'} onClick={() => setActive('Moduly')}><CircuitBoard size={18} />Moduly</button>
        </nav>
        <div className="nav-label tools-label">NÁSTROJE</div>
        <nav className="main-nav">
          <button className="nav-item" onClick={() => setActive('AI Assistant')}><Sparkles size={18} />AI Assistant<span className="new-dot" /></button>
          <button className="nav-item" onClick={() => setActive('Komponenty')}><Cpu size={18} />Knihovna komponent</button>
          <button className="nav-item" onClick={() => setActive('Dokumentace')}><BookOpen size={18} />Dokumentace</button>
        </nav>
        <div className="sidebar-bottom">
          <div className="system-card"><div className="system-head"><span className="status-dot" />SYSTÉM PŘIPRAVEN</div><p>Pracovní prostředí je připraveno na nový projekt.</p><div className="system-line"><span /></div></div>
          <button className="nav-item" onClick={() => setActive('Nastavení')}><Settings2 size={18} />Nastavení</button>
          <div className="profile"><div className="profile-avatar">P</div><div><b>Developer</b><span>Osobní účet</span></div><ChevronDown size={15} /></div>
        </div>
      </aside>

      {sidebarOpen && <button className="mobile-backdrop" onClick={() => setSidebarOpen(false)} aria-label="Zavřít navigaci" />}
      <main className="main-content">
        <header className="topbar">
          <button className="icon-button mobile-menu" onClick={() => setSidebarOpen(true)} aria-label="Otevřít menu"><Menu size={20} /></button>
          <div className="breadcrumbs"><span>Workspace</span><span className="crumb-slash">/</span><b>{active}</b></div>
          <div className="top-actions"><div className="connection"><span className="status-dot" />Všechny systémy funkční</div><button className="icon-button" aria-label="Nastavení"><Settings2 size={18} /></button><div className="top-avatar">P</div></div>
        </header>

        <div className="page-wrap">
          <section className="welcome-row">
            <div><div className="eyebrow"><span className="eyebrow-line" />ENGINEERING, CONNECTED</div><h1>Vítej v <span>TECHNEX</span></h1><p className="welcome-copy">Jedno prostředí. Všechny tvoje technické nápady.</p></div>
            <button className="primary-button" onClick={() => setActive('Nový projekt')}><Plus size={17} />Nový projekt</button>
          </section>

          <section className="hero-panel">
            <div className="hero-grid" />
            <div className="hero-content"><div className="hero-pill"><Sparkles size={13} /> TVOJE TECHNICKÁ LABORATOŘ</div><h2>Od prvního návrhu<br />k <span>funkčnímu řešení.</span></h2><p>Navrhuj obvody, programuj mikrokontroléry, automatizuj procesy a stav roboty. Všechno na jednom místě.</p><button className="hero-button" onClick={() => setActive('Projekty')}>Prozkoumat workspace <ArrowUpRight size={16} /></button></div>
            <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" /><div className="core-glow" /><div className="core-chip"><Zap size={42} /></div><div className="float-node node-a"><CircuitBoard size={19} /></div><div className="float-node node-b"><Cpu size={19} /></div><div className="float-node node-c"><Workflow size={19} /></div><div className="float-node node-d"><Activity size={19} /></div><div className="orbit-caption">ENGINEERING CORE <span>• ONLINE</span></div></div>
            <div className="hero-footer"><span><ShieldCheck size={14} /> Modularní platforma</span><span><Zap size={14} /> Připraveno na vývoj</span><span><Sparkles size={14} /> AI-ready prostředí</span></div>
          </section>

          <section className="section-heading"><div><div className="eyebrow">TVŮJ TOOLKIT</div><h2>Engineering moduly</h2><p>Vyber si nástroj a pusť se do práce.</p></div><div className="module-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Hledat modul..." aria-label="Hledat modul" /></div></section>

          <section className="module-grid">
            {filteredModules.map((module, index) => {
              const Icon = module.icon;
              return <button className="module-card" key={module.id} onClick={() => setActive(module.name)} style={{ animationDelay: `${index * 45}ms` }}><div className={`module-icon ${module.color}`}><Icon size={21} /></div><div className="module-tag">{module.tag}</div><h3>{module.name}<ArrowUpRight size={15} /></h3><p>{module.description}</p><div className="module-open">Otevřít modul <span>→</span></div></button>;
            })}
            {filteredModules.length === 0 && <div className="empty-state">Žádný modul neodpovídá hledání „{query}“.</div>}
          </section>

          <section className="bottom-grid"><div className="bottom-panel"><div className="panel-title"><div className="small-panel-icon"><FolderKanban size={17} /></div><div><h3>Nedávné projekty</h3><p>Tvoje rozpracovaná práce</p></div></div><div className="empty-projects"><div className="empty-project-icon"><Plus size={20} /></div><b>Zatím tu nic není</b><span>Vytvoř svůj první projekt a dej nápad do pohybu.</span><button onClick={() => setActive('Nový projekt')}>Vytvořit projekt <ArrowUpRight size={14} /></button></div></div><div className="bottom-panel ai-panel"><div className="panel-title"><div className="small-panel-icon ai-icon"><Sparkles size={17} /></div><div><h3>AI Engineering</h3><p>Technický parťák pro tvoje nápady</p></div></div><div className="ai-prompt"><Sparkles size={17} /><span>Na čem dnes pracujeme?</span><ArrowUpRight size={16} /></div><div className="ai-footnote">AI asistent bude pomáhat s návrhy, kódem a diagnostikou.</div></div></section>

          <footer className="footer"><span>TECHNEX <i>•</i> ENGINEERING WORKSPACE</span><span>BUILD SOMETHING THAT MATTERS.</span><span>v0.1.0 · DEVELOPMENT</span></footer>
        </div>
      </main>
    </div>
  );
}

export default App;
