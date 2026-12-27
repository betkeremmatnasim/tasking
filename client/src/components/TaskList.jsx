import TaskItem from './TaskItem.jsx';

export default function TaskList({ tasks, ...handlers }) {
  return (
    <ul className="task-list">
      {tasks.map((t) => (
        <TaskItem key={t.id} task={t} {...handlers} />
      ))}
    </ul>
  );
}
