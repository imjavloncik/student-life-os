export const pages = ['dashboard', 'tasks', 'habits', 'focus', 'university', 'finance', 'notes', 'goals', 'settings'] as const;
export type Page = (typeof pages)[number];
export const icons: Record<Page, string> = { dashboard: 'home', tasks: 'check', habits: 'repeat', focus: 'timer', university: 'book', finance: 'wallet', notes: 'note', goals: 'target', settings: 'cog' };
