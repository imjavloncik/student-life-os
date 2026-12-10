import { useRef, useState } from 'react';
import { exportAll, importAll } from '../lib/db';
import { useI18n, type Lang } from '../lib/i18n';

export function Settings({ dark, toggleDark }: { dark: boolean; toggleDark: () => void }) {
  const { t, lang, setLang } = useI18n();
  const file = useRef<HTMLInputElement>(null);
  const [error, setError] = useState('');
  const backup = async () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([await exportAll()], { type: 'application/json' }));
    a.download = `student-life-os-${new Date().toISOString().slice(0, 10)}.json`; a.click(); URL.revokeObjectURL(a.href);
  };
  const restore = async (f: File | undefined) => {
    if (!f) return;
    try { await importAll(await f.text()); location.reload(); } catch { setError(t('restoreFail')); }
  };
  return (<section><h1>{t('settings')}</h1>
    <label className="field">{t('language')}<select value={lang} onChange={(e) => setLang(e.target.value as Lang)}><option value="uz">O‘zbekcha</option><option value="en">English</option><option value="ru">Русский</option></select></label>
    <label className="field">{t('theme')}<button onClick={toggleDark}>{dark ? t('light') : t('dark')}</button></label>
    <div className="row"><button onClick={() => void backup()}>{t('backup')}</button><button onClick={() => file.current?.click()}>{t('restore')}</button>
      <input ref={file} hidden type="file" accept="application/json" onChange={(e) => void restore(e.target.files?.[0])} /></div>
    {error && <p role="alert" className="error">{error}</p>}
  </section>);
}
