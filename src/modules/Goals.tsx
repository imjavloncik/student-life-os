import { useState, type FormEvent } from 'react';
import { Icon } from '../lib/Icon';
import { uid } from '../lib/db';
import { useI18n } from '../lib/i18n';
import { useCollection } from '../lib/useCollection';
import { goals } from './stores';

export function Goals() {
  const { t } = useI18n();
  const { items, save, remove } = useCollection(goals);
  const [title, setTitle] = useState('');
  const submit = async (e: FormEvent) => { e.preventDefault(); if (!title.trim()) return; await save({ id: uid(), title: title.trim(), progress: 0 }); setTitle(''); };
  return (<section><h1>{t('goals')}</h1>
    <form className="row" onSubmit={submit}><input className="grow" aria-label={t('title')} placeholder={t('title')} value={title} onChange={(e) => setTitle(e.target.value)} /><button className="primary">{t('add')}</button></form>
    {items.length === 0 ? <p className="empty">{t('emptyGoals')}</p> : items.map((g) => (
      <article className="card" key={g.id}><div className="row"><strong className="grow">{g.title}</strong><span className="muted">{g.progress}%</span>
        <button className="ghost" aria-label={t('delete')} onClick={() => void remove(g.id)}><Icon name="trash" /></button></div>
        <input type="range" min={0} max={100} step={5} aria-label={t('progress')} value={g.progress} onChange={(e) => void save({ ...g, progress: Number(e.target.value) })} /></article>))}
  </section>);
}
