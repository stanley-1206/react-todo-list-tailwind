import { Segment } from './Segment/Segment';

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export function SegmentedControl({ currentFilter, onFilterChange }) {
  return (
    <div
      className="inline-flex items-center rounded-lg bg-shell p-0.5 max-[480px]:flex max-[480px]:w-full"
      role="group"
      aria-label="Filter tasks"
    >
      {FILTERS.map((filter) => (
        <Segment
          key={filter.value}
          active={currentFilter === filter.value}
          onClick={() => onFilterChange(filter.value)}
        >
          {filter.label}
        </Segment>
      ))}
    </div>
  );
}
