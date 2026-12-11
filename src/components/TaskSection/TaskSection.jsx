import { SegmentedControl } from './SegmentedControl/SegmentedControl';
import { EmptyState } from './EmptyState/EmptyState';
import { TaskList } from './TaskList/TaskList';

export function TaskSection({
  tasks,
  currentFilter,
  onFilterChange,
  onToggleTask,
  onSaveTask,
  onDeleteTask,
}) {
  return (
    <div className="w-full">
      <div className="mx-auto min-h-[419px] w-full overflow-hidden rounded-2xl bg-white outline-1 outline-solid outline-line">
        <div className="p-3">
          <SegmentedControl currentFilter={currentFilter} onFilterChange={onFilterChange} />
        </div>
        <hr className="m-0 h-px border-0 bg-line" />
        {tasks.length === 0 ? (
          <EmptyState currentFilter={currentFilter} />
        ) : (
          <TaskList
            tasks={tasks}
            onToggleTask={onToggleTask}
            onSaveTask={onSaveTask}
            onDeleteTask={onDeleteTask}
          />
        )}
      </div>
    </div>
  );
}
