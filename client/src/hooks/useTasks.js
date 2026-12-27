import { useEffect, useState } from 'react';
import { load, save, TASKS_KEY } from '../lib/storage.js';
import { addDaysISO, todayISO } from '../lib/dates.js';

function makeTask(fields) {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    title: '',
    description: '',
    context: 'business',
    priority: 'medium',
    dueDate: null,
    status: 'todo',
    createdAt: now,
    updatedAt: now,
    ...fields,
  };
}

function seedTasks() {
  const t = todayISO();
  return [
    makeTask({ title: 'הכנת מצגת לפרויקט', priority: 'high', status: 'in_progress', dueDate: addDaysISO(t, -1) }),
    makeTask({ title: 'שליחת הצעת מחיר ללקוח', priority: 'medium', dueDate: addDaysISO(t, 2) }),
    makeTask({ title: 'פגישת תכנון שבועית', priority: 'low', dueDate: addDaysISO(t, 3) }),
    makeTask({ title: 'עדכון חשבוניות', priority: 'medium', dueDate: addDaysISO(t, 7) }),
    makeTask({ title: 'מענה למיילים מהשבוע', priority: 'low', status: 'in_progress' }),
    makeTask({ title: 'קניות לשבת', context: 'personal', priority: 'medium', dueDate: addDaysISO(t, 1) }),
    makeTask({ title: 'להתקשר לסבתא', context: 'personal', priority: 'high', dueDate: t }),
    makeTask({ title: 'לקבוע תור לרופא שיניים', context: 'personal', priority: 'low' }),
  ];
}

function initTasks() {
  const { value, exists, error } = load(TASKS_KEY, []);
  if (error || !Array.isArray(value)) return { tasks: [], error: true };
  if (!exists) return { tasks: seedTasks(), error: false };
  return { tasks: value, error: false };
}

export function useTasks() {
  const [state] = useState(initTasks);
  const [tasks, setTasks] = useState(state.tasks);

  useEffect(() => save(TASKS_KEY, tasks), [tasks]);

  const addTask = (fields) => setTasks((prev) => [...prev, makeTask(fields)]);

  const updateTask = (id, patch) =>
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...patch, updatedAt: new Date().toISOString() } : t))
    );

  const deleteTask = (id) => setTasks((prev) => prev.filter((t) => t.id !== id));

  return { tasks, addTask, updateTask, deleteTask, loadError: state.error };
}
