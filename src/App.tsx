import { useEffect, useState } from 'react';
import { Icon } from './lib/Icon';
import { I18nProvider, useI18n } from './lib/i18n';
import { icons, pages, type Page } from './lib/pages';
import { ls } from './lib/safe';
import { Dashboard } from './modules/Dashboard';
import { Finance } from './modules/Finance';
import { Focus } from './modules/Focus';
import { Goals } from './modules/Goals';
import { Habits } from './modules/Habits';
import { Notes } from './modules/Notes';
import { Palette } from './modules/Palette';
import { Settings } from './modules/Settings';
import { Tasks } from './modules/Tasks';
import { University } from './modules/University';

function Shell() {
  const { t } = useI18n();
  const [page, setPage] = useState<Page>(() => pages.find((p) => p === location.hash.slice(1)) ?? 'dashboard');
  const [collapsed, setCollapsed] = useState(false); const [pal, setPal] = useState(false);
  const [dark, setDark] = useState(() => ls.get('dark') === '1');
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; ls.set('dark', dark ? '1' : '0'); }, [dark]);
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPal((p) => !p); } else if (e.key === 'Escape') setPal(false); };
    addEventListener('keydown', h); return () => removeEventListener('keydown', h);
  }, []);
  const go = (p: Page) => { setPage(p); setPal(false); try { history.replaceState(null, '', `#${p}`); } catch { /* sandboxed */ } };
  return (<div className={`app ${collapsed ? 'collapsed' : ''}`}>
    <nav aria-label="Main">
      <div className="brand"><span className="logo">S</span><span className="label">Student Life OS</span></div>
      <button className="nav" onClick={() => setPal(true)}><Icon name="search" /><span className="label">{t('search')}</span><kbd className="label">Ctrl K</kbd></button>
      {pages.map((p) => <button key={p} className={`nav ${page === p ? 'active' : ''}`} aria-current={page === p ? 'page' : undefined} onClick={() => go(p)}><Icon name={icons[p]} /><span className="label">{t(p)}</span></button>)}
      <button className="nav toggle" aria-label="Toggle sidebar" onClick={() => setCollapsed(!collapsed)}><Icon name="menu" /></button>
    </nav>
    <main>
      {page === 'dashboard' && <Dashboard />}{page === 'tasks' && <Tasks />}{page === 'habits' && <Habits />}{page === 'focus' && <Focus />}
      {page === 'university' && <University />}{page === 'finance' && <Finance />}{page === 'notes' && <Notes />}{page === 'goals' && <Goals />}
      {page === 'settings' && <Settings dark={dark} toggleDark={() => setDark(!dark)} />}
    </main>
    <Palette open={pal} go={go} />
  </div>);
}
export default function App() { return <I18nProvider><Shell /></I18nProvider>; }
