import { useState, type FormEvent } from 'react';
import { Icon } from '../lib/Icon';
import { uid } from '../lib/db';
import { useI18n } from '../lib/i18n';
import { useCollection } from '../lib/useCollection';
import { addDays, habits, streak, today, type Habit } from './stores';

export function Habits() {
  const { t } = useI18n();
  const { items, save, remove } = useCollection(habits);
  const [name, setName] = useState('');
  const week = Array.from({ length: 7 }, (_, i) => addDays(today(), i - 6));
  const submit = async (e: FormEvent) => { e.preventDefault(); if (!name.trim()) return; await save({ id: uid(), name: name.trim(), days: [] }); setName(''); };
  const toggle = (h: Habit, day: string) => save({ ...h, days: h.days.includes(day) ? h.days.filter((x) => x !== day) : [...h.days, day] });
  return (<section><h1>{t('habits')}</h1>
    <form className="row" onSubmit={submit}><input className="grow" aria-label={t('title')} placeholder={t('title')} value={name} onChange={(e) => setName(e.target.value)} /><button className="primary">{t('add')}</button></form>
    {items.length === 0 ? <p className="empty">{t('emptyHabits')}</p> : <ul className="list">{items.map((h) => (
      <li key={h.id}><div className="grow"><div>{h.name}</div><small className="muted">{streak(h.days)} {t('streak')}</small></div>
        <div className="week">{week.map((d) => <button key={d} className={`day ${h.days.includes(d) ? 'on' : ''}`} aria-pressed={h.days.includes(d)} aria-label={d} title={d} onClick={() => void toggle(h, d)} />)}</div>
        <button className="ghost" aria-label={t('delete')} onClick={() => void remove(h.id)}><Icon name="trash" /></button></li>))}</ul>}
  </section>);
}
