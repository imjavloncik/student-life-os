import { useEffect, useState } from 'react';
import { uid } from '../lib/db';
import { useI18n } from '../lib/i18n';
import { useCollection } from '../lib/useCollection';
import { sessions, today } from './stores';

export function Focus() {
  const { t } = useI18n();
  const { items, save } = useCollection(sessions);
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  const [left, setLeft] = useState(25 * 60);
  const [run, setRun] = useState(false);
  useEffect(() => {
    if (!run) return;
    const end = Date.now() + left * 1000;
    const id = setInterval(() => { const l = Math.max(0, Math.round((end - Date.now()) / 1000)); setLeft(l); if (l === 0) setRun(false); }, 250);
    return () => clearInterval(id);
  }, [run]);
  useEffect(() => {
    if (left !== 0 || run) return;
    if (mode === 'focus') void save({ id: uid(), date: today(), minutes: 25 });
    const m = mode === 'focus' ? 'break' : 'focus';
    setMode(m); setLeft((m === 'focus' ? 25 : 5) * 60);
  }, [left, run]);
  const total = items.filter((s) => s.date === today()).reduce((a, s) => a + s.minutes, 0);
  const mm = String(Math.floor(left / 60)).padStart(2, '0'), ss = String(left % 60).padStart(2, '0');
  return (<section><h1>{t('focus')}</h1>
    <p className="muted">{mode === 'focus' ? t('focusMode') : t('breakMode')}</p>
    <div className="clock" role="timer">{mm}:{ss}</div>
    <div className="row"><button className="primary" onClick={() => setRun(!run)}>{run ? t('pause') : t('start')}</button>
      <button onClick={() => { setRun(false); setLeft((mode === 'focus' ? 25 : 5) * 60); }}>{t('reset')}</button></div>
    <p className="stat">{t('focusToday')}: <strong>{total} {t('min')}</strong></p>
  </section>);
}
