import { useState, type FormEvent } from 'react';
import { Icon } from '../lib/Icon';
import { uid } from '../lib/db';
import { gpa } from '../lib/gpa';
import { useI18n } from '../lib/i18n';
import { useCollection } from '../lib/useCollection';
import { daysBetween, exams, subjects, today } from './stores';

export function University() {
  const { t } = useI18n();
  const S = useCollection(subjects), E = useCollection(exams);
  const [name, setName] = useState(''); const [credits, setCredits] = useState(''); const [grade, setGrade] = useState('');
  const [exSub, setExSub] = useState(''); const [exDate, setExDate] = useState('');
  const addSubject = async (e: FormEvent) => {
    e.preventDefault();
    const c = Number(credits), g = Number(grade);
    if (!name.trim() || !(c > 0) || grade === '' || g < 0 || g > 100) return;
    await S.save({ id: uid(), name: name.trim(), credits: c, grade: g }); setName(''); setCredits(''); setGrade('');
  };
  const addExam = async (e: FormEvent) => { e.preventDefault(); if (!exSub.trim() || !exDate) return; await E.save({ id: uid(), subject: exSub.trim(), date: exDate }); setExSub(''); setExDate(''); };
  return (<section><h1>{t('university')}</h1><p className="stat">{t('gpa')}: <strong>{gpa(S.items).toFixed(2)}</strong></p>
    <form className="row" onSubmit={addSubject}>
      <input className="grow" aria-label={t('subject')} placeholder={t('subject')} value={name} onChange={(e) => setName(e.target.value)} />
      <input aria-label={t('credits')} placeholder={t('credits')} inputMode="numeric" value={credits} onChange={(e) => setCredits(e.target.value)} />
      <input aria-label={t('grade')} placeholder={t('grade')} inputMode="numeric" value={grade} onChange={(e) => setGrade(e.target.value)} />
      <button className="primary">{t('add')}</button></form>
    {S.items.length === 0 ? <p className="empty">{t('emptyUni')}</p> : <ul className="list">{S.items.map((i) => (
      <li key={i.id}><span className="grow">{i.name}</span><span className="muted">{i.credits} · {i.grade}</span>
        <button className="ghost" aria-label={t('delete')} onClick={() => void S.remove(i.id)}><Icon name="trash" /></button></li>))}</ul>}
    <h2>{t('exams')}</h2>
    <form className="row" onSubmit={addExam}>
      <input className="grow" aria-label={t('subject')} placeholder={t('subject')} value={exSub} onChange={(e) => setExSub(e.target.value)} />
      <input type="date" aria-label={t('date')} value={exDate} onChange={(e) => setExDate(e.target.value)} /><button className="primary">{t('add')}</button></form>
    <ul className="list">{[...E.items].sort((a, b) => a.date.localeCompare(b.date)).map((x) => { const n = daysBetween(today(), x.date); return (
      <li key={x.id}><span className="grow">{x.subject}</span><span className="muted">{x.date}</span><span className={`badge ${n < 0 ? '' : n <= 7 ? 'late' : ''}`}>{n >= 0 ? `${n} ${t('daysLeft')}` : '✓'}</span>
        <button className="ghost" aria-label={t('delete')} onClick={() => void E.remove(x.id)}><Icon name="trash" /></button></li>); })}</ul>
  </section>);
}
