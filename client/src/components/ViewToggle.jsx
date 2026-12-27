import { BoardIcon, ListIcon } from './Icons.jsx';

const VIEWS = [
  { id: 'list', label: 'רשימה', Icon: ListIcon },
  { id: 'board', label: 'לוח', Icon: BoardIcon },
];

export default function ViewToggle({ view, onChange }) {
  return (
    <div className="view-toggle" role="radiogroup" aria-label="בחירת תצוגה">
      {VIEWS.map(({ id, label, Icon }) => (
        <button
          key={id}
          role="radio"
          aria-checked={view === id}
          className={view === id ? 'is-active' : ''}
          onClick={() => onChange(id)}
        >
          <Icon />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}
