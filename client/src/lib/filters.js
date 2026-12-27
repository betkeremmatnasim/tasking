import { PRIORITY_ORDER } from '../constants.js';
import { addDaysISO, isOverdue, todayISO } from './dates.js';

export function applyFilters(tasks, context, filters, today = todayISO()) {
  const q = filters.search.trim().toLowerCase();
  const weekEnd = addDaysISO(today, 6);

  return tasks.filter((t) => {
    if (t.context !== context) return false;
    if (filters.statuses.length && !filters.statuses.includes(t.status)) return false;
    if (filters.priority !== 'all' && t.priority !== filters.priority) return false;

    if (filters.due === 'today' && t.dueDate !== today) return false;
    if (filters.due === 'week' && !(t.dueDate && t.dueDate >= today && t.dueDate <= weekEnd)) return false;
    if (filters.due === 'overdue' && !isOverdue(t, today)) return false;

    if (q) {
      const hay = `${t.title} ${t.description}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

/** Due date ascending (no date last), then priority high → low. */
export function sortTasks(tasks) {
  return [...tasks].sort((a, b) => {
    if (a.dueDate !== b.dueDate) {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return a.dueDate < b.dueDate ? -1 : 1;
    }
    return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
  });
}

export function isFiltered(filters) {
  return Boolean(
    filters.search.trim() || filters.statuses.length || filters.priority !== 'all' || filters.due !== 'all'
  );
}
