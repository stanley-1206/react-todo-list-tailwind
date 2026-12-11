import iconList from '../../../img/icon-list.svg';

const COPY_BY_FILTER = {
  all: {
    title: 'No tasks yet',
    description: 'Add your first task above to get started. Stay productive!',
  },
  active: {
    title: 'No active tasks',
    description: 'Everything is done. Nice work!',
  },
  completed: {
    title: 'Nothing completed yet',
    description: 'Check off a task to see it here.',
  },
};

export function EmptyState({ currentFilter = 'all' }) {
  const { title, description } = COPY_BY_FILTER[currentFilter] ?? COPY_BY_FILTER.all;

  return (
    <div className="flex min-h-[370px] w-full flex-col">
      <div className="m-auto flex min-h-[131px] w-[200px] flex-col items-center justify-center text-center">
        <div className="mb-[18px] flex size-12 items-center justify-center rounded-lg bg-shell p-3">
          <img src={iconList} alt="" className="size-6" />
        </div>
        <p className="mb-1.5 text-base font-semibold leading-[1.4] text-ink">{title}</p>
        <p className="m-0 text-sm font-normal leading-[1.4] text-hint">{description}</p>
      </div>
    </div>
  );
}
