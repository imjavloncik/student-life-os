import { useCallback, useEffect, useState } from 'react';
import type { Collection } from './db';

export function useCollection<T extends { id: string }>(c: Collection<T>) {
  const [items, setItems] = useState<T[]>([]);
  const reload = useCallback(async () => setItems(await c.all()), [c]);
  useEffect(() => { void reload(); }, [reload]);
  const save = async (i: T) => { await c.put(i); await reload(); };
  const remove = async (id: string) => { await c.remove(id); await reload(); };
  return { items, save, remove };
}
