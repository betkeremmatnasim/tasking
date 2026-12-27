import BoardColumn from './BoardColumn.jsx';
import { STATUS_LABELS } from '../constants.js';

export default function TaskBoard({ tasks, onMove, onOpen, onStatusChange }) {
  return (
    <div className="board">
      {Object.keys(STATUS_LABELS).map((status) => (
        <BoardColumn
          key={status}
          status={status}
          tasks={tasks.filter((t) => t.status === status)}
          onMove={onMove}
          onOpen={onOpen}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  );
}
