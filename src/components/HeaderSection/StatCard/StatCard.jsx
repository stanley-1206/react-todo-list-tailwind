import iconHeaderList from '../../../img/icon-header-list.svg';
import iconHeaderClipboard from '../../../img/icon-header-clipboard.svg';
import iconHeaderCheck from '../../../img/icon-header-check.svg';

export function StatCard({ totalTasksCount, activeTasksCount, completedTasksCount }) {
  const cards = [
    {
      label: 'Task',
      value: totalTasksCount,
      icon: iconHeaderClipboard,
      tone: 'bg-[linear-gradient(to_bottom,#cf8bf9,#b264fd)] text-[#f2c7ff]',
    },
    {
      label: 'Active',
      value: activeTasksCount,
      icon: iconHeaderList,
      tone: 'bg-[linear-gradient(to_bottom,#5f98ff,#1865d5)] text-[#82d0ff]',
    },
    {
      label: 'Done',
      value: completedTasksCount,
      icon: iconHeaderCheck,
      tone: 'bg-[linear-gradient(to_bottom,#85e980,#4d9a44)] text-[#d4f5d0]',
    },
  ];

  return (
    <div className="flex gap-1.5">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`min-w-0 flex-1 rounded-xl p-3 max-[480px]:p-2 ${card.tone}`}
        >
          <img src={card.icon} alt="" className="mb-2 size-6 object-contain" />
          <div className="flex items-end justify-between gap-1">
            <span className="text-sm font-semibold leading-[1.4] max-[480px]:text-[12px]">
              {card.label}
            </span>
            <span className="text-[40px] font-semibold leading-none max-[480px]:text-[28px]">
              {card.value}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
