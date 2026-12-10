import { useState } from 'react';
import { Icon } from '../lib/Icon';
import { uid } from '../lib/db';
import { useI18n } from '../lib/i18n';
import { useCollection } from '../lib/useCollection';
import { notes } from './stores';

export function Notes() {
  const { t } = useI18n();
  const { items, save, remove } = useCollection(notes);
  const [q, setQ] = useState('');
  const shown = items.filter((n) => `${n.title} ${n.body}`.toLowerCase().includes(q.toLowerCase())).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return (<section><h1>{t('notes')}</h1>
    <div className="row"><input className="grow" aria-label={t('search')} placeholder={t('search')} value={q} onChange={(e) => setQ(e.target.value)} />
      <button className="primary" onClick={() => void save({ id: uid(), title: '', body: '', createdAt: new Date().toISOString() })}>{t('add')}</button></div>
    {shown.length === 0 ? <p className="empty">{t('emptyNotes')}</p> : shown.map((n) => (
      <article className="card" key={n.id}>
        <div className="row"><input className="grow bare" aria-label={t('title')} placeholder={t('title')} defaultValue={n.title} onBlur={(e) => void save({ ...n, title: e.target.value })} />
          <button className="ghost" aria-label={t('delete')} onClick={() => void remove(n.id)}><Icon name="trash" /></button></div>
        <textarea aria-label={t('body')} placeholder={t('body')} rows={4} defaultValue={n.body} onBlur={(e) => void save({ ...n, body: e.target.value })} /></article>))}
  </section>);
}
