import { createContext, useContext, useState, type ReactNode } from 'react';
import { ls } from './safe';

// [uz, en, ru]
const d = {
  dashboard: ['Boshqaruv paneli', 'Dashboard', 'Панель'], tasks: ['Vazifalar', 'Tasks', 'Задачи'], habits: ['Odatlar', 'Habits', 'Привычки'],
  focus: ['Fokus', 'Focus', 'Фокус'], university: ['Universitet', 'University', 'Университет'], finance: ['Moliya', 'Finance', 'Финансы'],
  notes: ['Yozuvlar', 'Notes', 'Заметки'], goals: ['Maqsadlar', 'Goals', 'Цели'], settings: ['Sozlamalar', 'Settings', 'Настройки'],
  add: ['Qo‘shish', 'Add', 'Добавить'], delete: ['O‘chirish', 'Delete', 'Удалить'], title: ['Nomi', 'Title', 'Название'],
  amount: ['Summa', 'Amount', 'Сумма'], category: ['Turkum', 'Category', 'Категория'], income: ['Kirim', 'Income', 'Доход'], expense: ['Chiqim', 'Expense', 'Расход'],
  balance: ['Balans', 'Balance', 'Баланс'], openTasks: ['Ochiq vazifalar', 'Open tasks', 'Открытые задачи'], dueToday: ['Muddati kelgan', 'Due or overdue', 'Срок наступил'],
  subject: ['Fan', 'Subject', 'Предмет'], credits: ['Kredit', 'Credits', 'Кредиты'], grade: ['Baho (0–100)', 'Grade (0–100)', 'Оценка (0–100)'], gpa: ['GPA', 'GPA', 'GPA'],
  priority: ['Muhimlik', 'Priority', 'Приоритет'], high: ['Yuqori', 'High', 'Высокий'], mid: ['O‘rta', 'Medium', 'Средний'], low: ['Past', 'Low', 'Низкий'],
  due: ['Muddat', 'Due', 'Срок'], date: ['Sana', 'Date', 'Дата'], streak: ['kun ketma-ket', 'day streak', 'дн. подряд'], min: ['daq', 'min', 'мин'],
  start: ['Boshlash', 'Start', 'Старт'], pause: ['To‘xtatish', 'Pause', 'Пауза'], reset: ['Qayta', 'Reset', 'Сброс'],
  focusMode: ['Diqqat', 'Focus', 'Фокус'], breakMode: ['Tanaffus', 'Break', 'Перерыв'], focusToday: ['Bugungi fokus', 'Focus today', 'Фокус сегодня'],
  exams: ['Imtihonlar', 'Exams', 'Экзамены'], daysLeft: ['kun qoldi', 'days left', 'дн. осталось'], nextExam: ['Keyingi imtihon', 'Next exam', 'Ближайший экзамен'], noExam: ['Yo‘q', 'None', 'Нет'],
  habitsToday: ['Bugungi odatlar', 'Habits today', 'Привычки сегодня'], progress: ['Jarayon', 'Progress', 'Прогресс'], body: ['Matn', 'Text', 'Текст'],
  spending: ['Shu oy chiqimlari', 'Spending this month', 'Расходы за месяц'], exportCsv: ['CSV yuklab olish', 'Download CSV', 'Скачать CSV'],
  search: ['Qidirish', 'Search', 'Поиск'], searchHint: ['Sahifa, vazifa yoki yozuv qidiring', 'Find a page, task or note', 'Найдите страницу, задачу или заметку'],
  emptyTasks: ['Hali vazifa yo‘q. Birinchisini yuqoridan qo‘shing.', 'No tasks yet. Add your first one above.', 'Задач пока нет. Добавьте первую выше.'],
  emptyFin: ['Hali yozuv yo‘q. Birinchi kirim yoki chiqimni qo‘shing.', 'No entries yet. Add your first income or expense.', 'Записей пока нет. Добавьте первый доход или расход.'],
  emptyUni: ['Hali fan yo‘q. Fan, kredit va bahoni kiriting.', 'No subjects yet. Enter a subject, credits and grade.', 'Предметов пока нет. Введите предмет, кредиты и оценку.'],
  emptyHabits: ['Hali odat yo‘q. Masalan: «Kuniga 30 daqiqa kitob».', 'No habits yet. Try “Read 30 minutes”.', 'Привычек пока нет. Например: «Читать 30 минут».'],
  emptyNotes: ['Hali yozuv yo‘q. Fikrlar, konspektlar, kundalik shu yerda.', 'No notes yet. Ideas, lecture notes and journal live here.', 'Заметок пока нет. Здесь мысли, конспекты и дневник.'],
  emptyGoals: ['Hali maqsad yo‘q. Birinchi maqsadingizni yozing.', 'No goals yet. Write your first goal.', 'Целей пока нет. Запишите первую цель.'],
  theme: ['Mavzu', 'Theme', 'Тема'], language: ['Til', 'Language', 'Язык'], dark: ['Tungi', 'Dark', 'Тёмная'], light: ['Kunduzgi', 'Light', 'Светлая'],
  backup: ['Zaxira nusxa yuklab olish', 'Download backup', 'Скачать резервную копию'], restore: ['Zaxiradan tiklash', 'Restore from backup', 'Восстановить из копии'],
  restoreFail: ['Fayl o‘qilmadi. To‘g‘ri JSON zaxira faylini tanlang.', 'Could not read the file. Choose a valid JSON backup.', 'Не удалось прочитать файл. Выберите корректный JSON.'],
} as const;

export type Lang = 'uz' | 'en' | 'ru';
export type Key = keyof typeof d;
const idx: Record<Lang, 0 | 1 | 2> = { uz: 0, en: 1, ru: 2 };
interface Ctx { lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string }
const I18n = createContext<Ctx>(null as unknown as Ctx);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, set] = useState<Lang>((ls.get('lang') as Lang) || 'uz');
  const setLang = (l: Lang) => { ls.set('lang', l); document.documentElement.lang = l; set(l); };
  return <I18n.Provider value={{ lang, setLang, t: (k) => d[k][idx[lang]] }}>{children}</I18n.Provider>;
}
export const useI18n = () => useContext(I18n);
