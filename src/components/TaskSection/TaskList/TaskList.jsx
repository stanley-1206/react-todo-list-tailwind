import { Task } from './Task/Task';

export function TaskList({ tasks, onToggleTask, onSaveTask, onDeleteTask }) {
  return (
    <div className="w-full">
      <ul className="m-0 flex min-h-[359px] w-full list-none flex-col gap-2.5 p-3">
        {tasks.map((task) => (
          <Task
            key={task.id}
            id={task.id}
            checked={task.checked}
            onToggleTask={onToggleTask}
            onSaveTask={onSaveTask}
            onDeleteTask={onDeleteTask}
          >
            {task.text}
          </Task>
        ))}
      </ul>
    </div>
  );
}
