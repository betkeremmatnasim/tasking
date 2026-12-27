import { useEffect, useState } from 'react';
import { load, save, SETTINGS_KEY } from '../lib/storage.js';
import { DEFAULT_FILTERS } from '../constants.js';

function initSettings() {
  const { value } = load(SETTINGS_KEY, null);
  const ok = value && typeof value === 'object';
  return {
    activeContext: ok && value.activeContext === 'personal' ? 'personal' : 'business',
    view: ok && value.view === 'board' ? 'board' : 'list',
    filters: {
      business: { ...DEFAULT_FILTERS, ...(ok && value.filters?.business) },
      personal: { ...DEFAULT_FILTERS, ...(ok && value.filters?.personal) },
    },
  };
}

export function useSettings() {
  const [settings, setSettings] = useState(initSettings);

  useEffect(() => save(SETTINGS_KEY, settings), [settings]);

  const setContext = (activeContext) => setSettings((s) => ({ ...s, activeContext }));

  const setView = (view) => setSettings((s) => ({ ...s, view }));

  const updateFilters = (context, patch) =>
    setSettings((s) => ({
      ...s,
      filters: { ...s.filters, [context]: { ...s.filters[context], ...patch } },
    }));

  const resetFilters = (context) =>
    setSettings((s) => ({ ...s, filters: { ...s.filters, [context]: { ...DEFAULT_FILTERS } } }));

  return { settings, setContext, setView, updateFilters, resetFilters };
}
