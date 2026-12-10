import { gpa } from '../lib/gpa';
import { useI18n } from '../lib/i18n';
import { useCollection } from '../lib/useCollection';
import { balanceOf, daysBetween, exams, goals, habits, sessions, subjects, tasks, today, txs, uzs } from './stores';

export function Dashboard() {
  const { t } = useI18n();
  const T = useCollection(tasks).items, X = useCollection(txs).items, S = useCollection(subjects).items, H = useCollection(habits).items;
  const E = useCollection(exams).items, G = useCollection(goals).items, F = useCollection(sessions).items;
  const d = today(), open = T.filter((x) => !x.done), due = open.filter((x) => x.due && x.due <= d);
  const next = E.filter((e) => e.date >= d).sort((a, b) => a.date.localeCompare(b.date))[0];
  const stats: [string, string][] = [
    [t('openTasks'), String(open.length)], [t('dueToday'), String(due.length)], [t('balance'), uzs(balanceOf(X))], [t('gpa'), gpa(S).toFixed(2)],
    [t('habitsToday'), `${H.filter((h) => h.days.includes(d)).length}/${H.length}`], [t('focusToday'), `${F.filter((s) => s.date === d).reduce((a, s) => a + s.minutes, 0)} ${t('min')}`],
    [t('nextExam'), next ? `${next.subject} · ${daysBetween(d, next.date)} ${t('daysLeft')}` : t('noExam')], [t('goals'), G.length ? `${Math.round(G.reduce((a, g) => a + g.progress, 0) / G.length)}%` : '—'],
  ];
  return (<section><h1>{t('dashboard')}</h1><p className="muted">{d}</p>
    <div className="stats">{stats.map(([k, v]) => <div key={k}><span>{k}</span><strong>{v}</strong></div>)}</div>
    {due.length > 0 && <><h2>{t('dueToday')}</h2><ul className="list">{due.slice(0, 5).map((x) => <li key={x.id}><span className="grow">{x.title}</span><span className={`badge ${x.due! < d ? 'late' : ''}`}>{x.due}</span></li>)}</ul></>}
  </section>);
}
