import { StatCard } from './StatCard/StatCard';

export function HeaderSection({ totalTasksCount, activeTasksCount, completedTasksCount }) {
  return (
    <div className="w-full p-[10px]">
      <h1 className="mb-[18px] text-[24px] font-semibold leading-[1.3]">Todolist</h1>
      <StatCard
        totalTasksCount={totalTasksCount}
        activeTasksCount={activeTasksCount}
        completedTasksCount={completedTasksCount}
      />
    </div>
  );
}
