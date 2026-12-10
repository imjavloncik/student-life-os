import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../lib/i18n';
import { pages, type Page } from '../lib/pages';
import { useCollection } from '../lib/useCollection';
import { notes, tasks } from './stores';

function Body({ go }: { go: (p: Page) => void }) {
  const { t } = useI18n();
  const T = useCollection(tasks).items, N = useCollection(notes).items;
  const [q, setQ] = useState(''); const ref = useRef<HTMLInputElement>(null);
  useEffect(() => ref.current?.focus(), []);
  const all = [...pages.map((p) => ({ label: t(p), to: p, kind: '' })), ...T.map((x) => ({ label: x.title, to: 'tasks' as Page, kind: t('tasks') })), ...N.filter((x) => x.title).map((x) => ({ label: x.title, to: 'notes' as Page, kind: t('notes') }))];
  const res = all.filter((r) => r.label.toLowerCase().includes(q.toLowerCase())).slice(0, 8);
  return (<div className="overlay" onClick={() => go('dashboard')}><div className="palette" role="dialog" aria-label={t('search')} onClick={(e) => e.stopPropagation()}>
    <input ref={ref} placeholder={t('searchHint')} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && res[0]) go(res[0].to); }} />
    <ul>{res.map((r, i) => <li key={i}><button onClick={() => go(r.to)}><span>{r.label}</span><small className="muted">{r.kind}</small></button></li>)}</ul></div></div>);
}
export const Palette = ({ open, go }: { open: boolean; go: (p: Page) => void }) => (open ? <Body go={go} /> : null);
