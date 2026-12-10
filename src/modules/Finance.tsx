import { useState, type FormEvent } from 'react';
import { Icon } from '../lib/Icon';
import { uid } from '../lib/db';
import { useI18n } from '../lib/i18n';
import { useCollection } from '../lib/useCollection';
import { balanceOf, today, txs, uzs, type Tx } from './stores';

export function Finance() {
  const { t } = useI18n();
  const { items, save, remove } = useCollection(txs);
  const [type, setType] = useState<Tx['type']>('expense'); const [amount, setAmount] = useState(''); const [category, setCategory] = useState('');
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const n = Number(amount.replace(/\s/g, ''));
    if (!(n > 0)) return;
    await save({ id: uid(), type, amount: n, category: category.trim(), date: today() }); setAmount(''); setCategory('');
  };
  const month = items.filter((i) => i.type === 'expense' && i.date.startsWith(today().slice(0, 7)));
  const byCat = Object.entries(month.reduce<Record<string, number>>((m, i) => ({ ...m, [i.category || '—']: (m[i.category || '—'] ?? 0) + i.amount }), {})).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const max = byCat[0]?.[1] ?? 1;
  const csv = () => {
    const rows = ['date,type,category,amount', ...items.map((i) => `${i.date},${i.type},"${i.category.replace(/"/g, '""')}",${i.amount}`)].join('\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + rows], { type: 'text/csv' })); a.download = 'finance.csv'; a.click(); URL.revokeObjectURL(a.href);
  };
  return (<section><h1>{t('finance')}</h1><p className="stat">{t('balance')}: <strong>{uzs(balanceOf(items))}</strong></p>
    <form className="row" onSubmit={submit}>
      <select aria-label="type" value={type} onChange={(e) => setType(e.target.value as Tx['type'])}><option value="expense">{t('expense')}</option><option value="income">{t('income')}</option></select>
      <input aria-label={t('amount')} placeholder={t('amount')} inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value)} />
      <input className="grow" aria-label={t('category')} placeholder={t('category')} value={category} onChange={(e) => setCategory(e.target.value)} />
      <button className="primary">{t('add')}</button></form>
    {byCat.length > 0 && <div className="card"><strong>{t('spending')}</strong>{byCat.map(([c, v]) => (
      <div className="barrow" key={c}><span>{c}</span><div className="track"><div className="bar" style={{ width: `${(v / max) * 100}%` }} /></div><span className="muted">{uzs(v)}</span></div>))}</div>}
    {items.length === 0 ? <p className="empty">{t('emptyFin')}</p> : <>
      <ul className="list">{[...items].sort((a, b) => b.date.localeCompare(a.date)).map((i) => (
        <li key={i.id}><span className="grow">{i.date} · {i.category || t(i.type)}</span><span className={i.type}>{i.type === 'income' ? '+' : '−'}{uzs(i.amount)}</span>
          <button className="ghost" aria-label={t('delete')} onClick={() => void remove(i.id)}><Icon name="trash" /></button></li>))}</ul>
      <button onClick={csv}>{t('exportCsv')}</button></>}
  </section>);
}
