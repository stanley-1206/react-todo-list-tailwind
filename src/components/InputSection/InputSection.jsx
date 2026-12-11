import { useState } from 'react';

import iconPen from '../../img/icon-pen.svg';
import iconPlus from '../../img/icon-plus.svg';

export function InputSection({ onAddTask }) {
  const [inputValue, setInputValue] = useState('');
  const isSubmitDisabled = inputValue.trim() === '';

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isSubmitDisabled) {
      return;
    }

    onAddTask(inputValue);
    setInputValue('');
  };

  return (
    <div className="w-full p-[10px]">
      <form className="flex items-center justify-between gap-3" onSubmit={handleSubmit}>
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <img src={iconPen} alt="" className="size-[18px] shrink-0 object-contain" />
          <input
            type="text"
            name="task"
            className="w-full min-w-0 bg-transparent py-2 text-base leading-[1.4] text-ink outline-none placeholder:text-hint"
            placeholder="Add a new task..."
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            aria-label="Add a new task"
          />
        </div>
        <button
          type="submit"
          disabled={isSubmitDisabled}
          className={`flex h-[34px] w-[74px] shrink-0 items-center justify-center gap-1.5 rounded-lg text-base font-medium ${
            isSubmitDisabled
              ? 'cursor-not-allowed bg-[#ebebeb] text-[#c4c4c4]'
              : 'cursor-pointer bg-ink text-white'
          }`}
        >
          <img src={iconPlus} alt="" className="size-4 object-contain" />
          Add
        </button>
      </form>
    </div>
  );
}
