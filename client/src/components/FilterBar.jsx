import { useEffect, useRef, useState } from 'react';
import { CalendarIcon, ChevronIcon, SearchIcon } from './Icons.jsx';
import { DUE_FILTER_LABELS, PRIORITY_LABELS, STATUS_LABELS } from '../constants.js';

function StatusMulti({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const close = (e) => !ref.current?.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  const toggle = (s) => onChange(value.includes(s) ? value.filter((x) => x !== s) : [...value, s]);

  const label =
    value.length === 0
      ? 'כל הסטטוסים'
      : value.length === 1
        ? STATUS_LABELS[value[0]]
        : `${value.length} סטטוסים`;

  return (
    <div className="pill-field multi" ref={ref}>
      <button type="button" className="multi-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span>{label}</span>
        <ChevronIcon />
      </button>
      {open && (
        <div className="popover">
          {Object.entries(STATUS_LABELS).map(([k, l]) => (
            <label key={k} className="check">
              <input type="checkbox" checked={value.includes(k)} onChange={() => toggle(k)} />
              <span>{l}</span>
            </label>
          ))}
          {value.length > 0 && (
            <button type="button" className="link-btn" onClick={() => onChange([])}>
              נקה בחירה
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default function FilterBar({ filters, onChange, hideStatus = false }) {
  return (
    <div className={`filters ${hideStatus ? 'no-status' : ''}`}>
      <label className="pill-field search">
        <SearchIcon />
        <input
          type="search"
          placeholder="חיפוש משימה..."
          value={filters.search}
          onChange={(e) => onChange({ search: e.target.value })}
        />
      </label>

      {!hideStatus && (
        <StatusMulti value={filters.statuses} onChange={(statuses) => onChange({ statuses })} />
      )}

      <label className="pill-field select">
        <select value={filters.priority} onChange={(e) => onChange({ priority: e.target.value })}>
          <option value="all">כל העדיפויות</option>
          {Object.entries(PRIORITY_LABELS).map(([k, l]) => (
            <option key={k} value={k}>{l}</option>
          ))}
        </select>
        <ChevronIcon />
      </label>

      <label className="pill-field select with-icon">
        <CalendarIcon />
        <select value={filters.due} onChange={(e) => onChange({ due: e.target.value })}>
          {Object.entries(DUE_FILTER_LABELS).map(([k, l]) => (
            <option key={k} value={k}>{l}</option>
          ))}
        </select>
        <ChevronIcon />
      </label>
    </div>
  );
}
