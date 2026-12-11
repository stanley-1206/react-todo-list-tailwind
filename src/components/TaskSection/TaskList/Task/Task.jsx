import { useState } from 'react';

import iconCheckboxEmpty from '../../../../img/icon-checkbox-empty.svg';
import iconCheckboxFilled from '../../../../img/icon-checkbox-checked.svg';
import iconEdit from '../../../../img/icon-edit.svg';
import iconDelete from '../../../../img/icon-delete.svg';
import iconCheck from '../../../../img/icon-check.svg';
import iconCancel from '../../../../img/icon-cancel.svg';

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[#0088ff]';
const actionButtonClass = `flex size-4 shrink-0 items-center justify-center rounded opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100 ${focusRing}`;

export function Task({ id, checked, children, onToggleTask, onSaveTask, onDeleteTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(children);

  const startEditing = () => {
    setEditedText(children);
    setIsEditing(true);
  };

  const saveEdit = () => {
    const text = editedText.trim();
    if (text === '') {
      return;
    }

    onSaveTask(id, text);
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setEditedText(children);
    setIsEditing(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      saveEdit();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      cancelEdit();
    }
  };

  return (
    <li
      className={`group flex h-[56px] items-center justify-between gap-3 rounded-lg p-[18px] outline-1 outline-solid outline-line ${
        checked ? 'bg-shell' : 'bg-white'
      }`}
    >
      <div className="flex min-w-0 flex-1 items-center">
        <button
          type="button"
          role="checkbox"
          aria-checked={checked}
          aria-label={checked ? 'Mark task as active' : 'Mark task as completed'}
          onClick={() => onToggleTask(id)}
          className={`mr-3 size-5 shrink-0 rounded ${focusRing}`}
        >
          <img
            src={checked ? iconCheckboxFilled : iconCheckboxEmpty}
            alt=""
            className="size-5"
          />
        </button>

        {isEditing ? (
          <input
            type="text"
            className="min-w-0 flex-1 truncate rounded-lg border border-[#0088ff] px-2 py-1 text-base leading-[1.4] text-ink outline-none"
            placeholder={children}
            value={editedText}
            onChange={(event) => setEditedText(event.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Edit task"
            autoFocus
          />
        ) : (
          <span
            className={`min-w-0 flex-1 truncate text-base leading-[1.4] text-ink ${
              checked ? 'line-through' : ''
            }`}
          >
            {children}
          </span>
        )}
      </div>

      <div className="ml-3 flex items-center gap-3">
        <button
          type="button"
          className={actionButtonClass}
          onClick={isEditing ? saveEdit : startEditing}
          aria-label={isEditing ? 'Save task' : 'Edit task'}
        >
          <img src={isEditing ? iconCheck : iconEdit} alt="" className="size-4" />
        </button>

        <button
          type="button"
          className={actionButtonClass}
          onClick={isEditing ? cancelEdit : () => onDeleteTask(id)}
          aria-label={isEditing ? 'Cancel editing' : 'Delete task'}
        >
          <img src={isEditing ? iconCancel : iconDelete} alt="" className="size-4" />
        </button>
      </div>
    </li>
  );
}
