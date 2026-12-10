import { createStore, del, entries, set, setMany, type UseStore } from 'idb-keyval';
import type { ZodType } from 'zod';

export const uid = (): string => crypto.randomUUID();

// IndexedDB is the real store. Where the browser blocks it (e.g. a sandboxed preview), fall back to memory.
const mem = new Map<string, unknown>();
let store: UseStore | undefined;
try { store = createStore('student-life-os', 'records'); } catch { store = undefined; }

async function run<R>(idb: (s: UseStore) => Promise<R>, fallback: () => R): Promise<R> {
  if (store) { try { return await idb(store); } catch { store = undefined; } }
  return fallback();
}

export const persistent = () => store !== undefined;

export interface Collection<T extends { id: string }> {
  all(): Promise<T[]>;
  put(item: T): Promise<void>;
  remove(id: string): Promise<void>;
}

export function collection<T extends { id: string }>(name: string, schema: ZodType<T>): Collection<T> {
  const key = (id: string) => `${name}:${id}`;
  const own = ([k]: [unknown, unknown]) => String(k).startsWith(`${name}:`);
  return {
    async all() {
      const rows = await run((s) => entries(s), () => [...mem.entries()]);
      return rows.filter(own).map(([, v]) => schema.parse(v));
    },
    async put(item) {
      const v = schema.parse(item);
      await run((s) => set(key(item.id), v, s), () => { mem.set(key(item.id), v); });
    },
    async remove(id) { await run((s) => del(key(id), s), () => { mem.delete(key(id)); }); },
  };
}

export async function exportAll(): Promise<string> {
  const rows = await run((s) => entries(s), () => [...mem.entries()]);
  return JSON.stringify(Object.fromEntries(rows));
}
export async function importAll(json: string): Promise<void> {
  const data = Object.entries(JSON.parse(json) as Record<string, unknown>);
  await run((s) => setMany(data, s), () => { data.forEach(([k, v]) => mem.set(k, v)); });
}
