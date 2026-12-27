import { BriefcaseIcon, HeartIcon } from './Icons.jsx';
import { CONTEXT_LABELS } from '../constants.js';

const ICONS = { business: BriefcaseIcon, personal: HeartIcon };

export default function ContextSwitcher({ active, counts, onChange }) {
  return (
    <div className="ctx">
      <div className="ctx-toggle" role="tablist" aria-label="בחירת הקשר">
        {['business', 'personal'].map((c, i) => {
          const Icon = ICONS[c];
          return (
            <button
              key={c}
              role="tab"
              aria-selected={active === c}
              className={`ctx-btn ctx-${c} ${active === c ? 'is-active' : ''}`}
              onClick={() => onChange(c)}
              title={`Alt+${i + 1}`}
            >
              <Icon />
              <span>{CONTEXT_LABELS[c]}</span>
            </button>
          );
        })}
      </div>
      <div className="ctx-counts">
        {['business', 'personal'].map((c) => (
          <span key={c} className={`ctx-count ${active === c ? 'is-active' : ''}`}>
            {counts[c]} משימות פתוחות
          </span>
        ))}
      </div>
    </div>
  );
}
