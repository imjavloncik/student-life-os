import { useState, type FormEvent } from 'react';
import { Icon } from '../lib/Icon';
import { uid } from '../lib/db';
import { useI18n } from '../lib/i18n';
import { useCollection } from '../lib/useCollection';
import { tasks, today, type Task } from './stores';

const rank = { high: 0, mid: 1, low: 2 } as const;

export function Tasks() {
  const { t } = useI18n();
  const { items, save, remove } = useCollection(tasks);
  const [title, setTitle] = useState(''); const [due, setDue] = useState(''); const [pr, setPr] = useState<NonNullable<Task['priority']>>('mid');
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    await save({ id: uid(), title: title.trim(), done: false, createdAt: new Date().toISOString(), due: due || undefined, priority: pr });
    setTitle(''); setDue('');
  };
  const sorted = [...items].sort((a, b) => Number(a.done) - Number(b.done) || (a.due ?? '9').localeCompare(b.due ?? '9') || rank[a.priority ?? 'mid'] - rank[b.priority ?? 'mid']);
  return (<section><h1>{t('tasks')}</h1>
    <form className="row" onSubmit={submit}>
      <input className="grow" aria-label={t('title')} placeholder={t('title')} value={title} onChange={(e) => setTitle(e.target.value)} />
      <input type="date" aria-label={t('due')} value={due} onChange={(e) => setDue(e.target.value)} />
      <select aria-label={t('priority')} value={pr} onChange={(e) => setPr(e.target.value as typeof pr)}><option value="high">{t('high')}</option><option value="mid">{t('mid')}</option><option value="low">{t('low')}</option></select>
      <button className="primary">{t('add')}</button></form>
    {sorted.length === 0 ? <p className="empty">{t('emptyTasks')}</p> : <ul className="list">{sorted.map((i) => (
      <li key={i.id}><label><input type="checkbox" checked={i.done} onChange={() => void save({ ...i, done: !i.done })} /><span className={`dot ${i.priority ?? 'mid'}`} />
        <span className={i.done ? 'done' : ''}>{i.title}</span></label>
        {i.due && <span className={`badge ${!i.done && i.due < today() ? 'late' : ''}`}>{i.due}</span>}
        <button className="ghost" aria-label={t('delete')} onClick={() => void remove(i.id)}><Icon name="trash" /></button></li>))}</ul>}
  </section>);
}
