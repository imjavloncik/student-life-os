import { z } from 'zod';
import { collection } from '../lib/db';

export const taskSchema = z.object({ id: z.string(), title: z.string().min(1), done: z.boolean(), createdAt: z.string(), due: z.string().optional(), priority: z.enum(['low', 'mid', 'high']).optional() });
export const txSchema = z.object({ id: z.string(), type: z.enum(['income', 'expense']), amount: z.number().positive(), category: z.string(), date: z.string() });
export const subjectSchema = z.object({ id: z.string(), name: z.string().min(1), credits: z.number().positive(), grade: z.number().min(0).max(100) });
export const habitSchema = z.object({ id: z.string(), name: z.string().min(1), days: z.array(z.string()) });
export const noteSchema = z.object({ id: z.string(), title: z.string(), body: z.string(), createdAt: z.string() });
export const goalSchema = z.object({ id: z.string(), title: z.string().min(1), progress: z.number().min(0).max(100) });
export const examSchema = z.object({ id: z.string(), subject: z.string().min(1), date: z.string() });
export const sessionSchema = z.object({ id: z.string(), date: z.string(), minutes: z.number() });

export type Task = z.infer<typeof taskSchema>; export type Tx = z.infer<typeof txSchema>; export type Subject = z.infer<typeof subjectSchema>;
export type Habit = z.infer<typeof habitSchema>; export type Note = z.infer<typeof noteSchema>; export type Goal = z.infer<typeof goalSchema>;
export type Exam = z.infer<typeof examSchema>; export type Session = z.infer<typeof sessionSchema>;

export const tasks = collection<Task>('task', taskSchema); export const txs = collection<Tx>('tx', txSchema); export const subjects = collection<Subject>('subject', subjectSchema);
export const habits = collection<Habit>('habit', habitSchema); export const notes = collection<Note>('note', noteSchema); export const goals = collection<Goal>('goal', goalSchema);
export const exams = collection<Exam>('exam', examSchema); export const sessions = collection<Session>('session', sessionSchema);

export const uzs = (n: number) => new Intl.NumberFormat('uz-UZ', { style: 'currency', currency: 'UZS', maximumFractionDigits: 0 }).format(n);
export const balanceOf = (list: Tx[]) => list.reduce((s, x) => s + (x.type === 'income' ? x.amount : -x.amount), 0);
/** Today's date (YYYY-MM-DD) in the default time zone, Asia/Tashkent. */
export const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Tashkent' });
export const addDays = (s: string, n: number) => { const d = new Date(`${s}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
export const daysBetween = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
export const streak = (days: string[]) => { const s = new Set(days); let d = today(); if (!s.has(d)) d = addDays(d, -1); let n = 0; while (s.has(d)) { n++; d = addDays(d, -1); } return n; };
