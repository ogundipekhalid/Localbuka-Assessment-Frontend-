import { useCallback, useEffect, useRef, useState } from 'react';
import { getRestaurants } from '../services/api';
import { Filters, Restaurant, Sort } from '../types/restaurant';

export function useRestaurants(search: string, filters: Filters, sort: Sort) {
  const [items, setItems] = useState<Restaurant[]>([]);
  const [status, setStatus] = useState<'loading' | 'refreshing' | 'more' | 'idle'>('loading');
  const [error, setError] = useState('');
  const page = useRef(1);
  const hasMore = useRef(false);
  const request = useRef<AbortController | null>(null);

  const load = useCallback(async (next: number, mode: 'loading' | 'refreshing' | 'more') => {
    request.current?.abort();
    const controller = (request.current = new AbortController());
    setStatus(mode);
    setError('');

    try {
      const data = await getRestaurants(
        { ...filters, search: search || undefined, sort, page: next },
        controller.signal);

      if (controller.signal.aborted) return;

      page.current = next;
      hasMore.current = data.hasMore;
      setItems(old => next === 1
        ? data.items
        : [...old, ...data.items.filter(item => !old.some(existing => existing.id === item.id))]);
    } catch (error: any) {
      if (controller.signal.aborted) return;
      setError(error.response
        ? 'Something went wrong on our side.'
        : 'Cannot reach the server. Check your connection.');
    }

    request.current = null;
    setStatus('idle');
  }, [search, filters, sort]);

  useEffect(() => {
    setItems([]);
    hasMore.current = false;
    load(1, 'loading');
    return () => request.current?.abort();
  }, [load]);

  return {
    items,
    status,
    error,
    refresh: () => load(1, 'refreshing'),
    loadMore: () => {
      if (hasMore.current && !request.current && !error) load(page.current + 1, 'more');
    },
    retry: () => load(items.length ? page.current + 1 : 1, items.length ? 'more' : 'loading'),
  };
}
