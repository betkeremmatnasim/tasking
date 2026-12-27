export const CONTEXT_LABELS = {
  business: 'עסקי',
  personal: 'אישי',
};

export const STATUS_LABELS = {
  todo: 'לביצוע',
  in_progress: 'בתהליך',
  done: 'הושלם',
};

export const PRIORITY_LABELS = {
  high: 'עדיפות גבוהה',
  medium: 'עדיפות בינונית',
  low: 'עדיפות נמוכה',
};

export const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 };

export const DUE_FILTER_LABELS = {
  all: 'תאריך יעד',
  today: 'היום',
  week: 'השבוע',
  overdue: 'באיחור',
};

export const DEFAULT_FILTERS = {
  search: '',
  statuses: [], // empty = all
  priority: 'all',
  due: 'all',
};
