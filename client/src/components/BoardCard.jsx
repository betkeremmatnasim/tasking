import { useState } from 'react';
import { CalendarIcon } from './Icons.jsx';
import { PRIORITY_LABELS, STATUS_LABELS } from '../constants.js';
import { formatDate, isOverdue } from '../lib/dates.js';
import { originFromElement } from '../lib/confetti.js';

export default function BoardCard({ task, onOpen, onStatusChange }) {
  const [dragging, setDragging] = useState(false);
  const overdue = isOverdue(task);

  return (
    <li
      className={`card status-${task.status} ${dragging ? 'is-dragging' : ''}`}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('text/plain', task.id);
        e.dataTransfer.effectAllowed = 'move';
        setDragging(true);
      }}
      onDragEnd={() => setDragging(false)}
    >
      <span className={`prio-pill p-${task.priority}`}>
        <span className="prio-mark">!</span>
        {PRIORITY_LABELS[task.priority]}
      </span>

      <button className="card-title" onClick={() => onOpen(task)}>
        {task.title}
      </button>

      <div className="card-foot">
        <span className={`task-date ${overdue ? 'is-overdue' : ''} ${task.dueDate ? '' : 'is-empty'}`}>
          <CalendarIcon />
          <span className="date-text">{task.dueDate ? formatDate(task.dueDate) : 'ללא תאריך'}</span>
        </span>
        <select
          className="card-status"
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value, originFromElement(e.target))}
          aria-label="שינוי סטטוס"
        >
          {Object.entries(STATUS_LABELS).map(([k, l]) => (
            <option key={k} value={k}>{l}</option>
          ))}
        </select>
      </div>
    </li>
  );
}
