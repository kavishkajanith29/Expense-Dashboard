import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchSheetData, parseMonthData } from '../utils/sheetsParser.js';

const cache = new Map();

export function useSheetData(sheetName) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const abortRef = useRef(null);

  const load = useCallback(async (name) => {
    if (!name) return;
    if (cache.has(name)) {
      setData(cache.get(name));
      setError(null);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const table = await fetchSheetData(name);
      const parsed = parseMonthData(table);
      cache.set(name, parsed);
      setData(parsed);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load(sheetName);
  }, [sheetName, load]);

  return { data, loading, error, reload: () => { cache.delete(sheetName); load(sheetName); } };
}
