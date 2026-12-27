import { useRef, useState } from 'react';
import BoardCard from './BoardCard.jsx';
import { STATUS_LABELS } from '../constants.js';

export default function BoardColumn({ status, tasks, onMove, onOpen, onStatusChange }) {
  const [over, setOver] = useState(false);
  const depth = useRef(0); // dragenter/leave fire for children too

  const reset = () => {
    depth.current = 0;
    setOver(false);
  };

  return (
    <section
      className={`column col-${status} ${over ? 'is-over' : ''}`}
      onDragEnter={(e) => {
        e.preventDefault();
        depth.current += 1;
        setOver(true);
      }}
      onDragOver={(e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
      }}
      onDragLeave={() => {
        depth.current -= 1;
        if (depth.current <= 0) reset();
      }}
      onDrop={(e) => {
        e.preventDefault();
        reset();
        const id = e.dataTransfer.getData('text/plain');
        if (id) onMove(id, status, { x: e.clientX, y: e.clientY });
      }}
      aria-label={STATUS_LABELS[status]}
    >
      <header className="column-head">
        <span className="column-dot" aria-hidden />
        <h3>{STATUS_LABELS[status]}</h3>
        <span className="column-count">{tasks.length}</span>
      </header>

      {tasks.length ? (
        <ul className="column-cards">
          {tasks.map((t) => (
            <BoardCard key={t.id} task={t} onOpen={onOpen} onStatusChange={onStatusChange} />
          ))}
        </ul>
      ) : (
        <div className="column-empty">אפשר לגרור לכאן משימות</div>
      )}
    </section>
  );
}
