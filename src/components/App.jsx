import { useEffect, useMemo, useState } from 'react';

import { InputSection } from './InputSection/InputSection';
import { HeaderSection } from './HeaderSection/HeaderSection';
import { TaskSection } from './TaskSection/TaskSection';

const STORAGE_KEY = 'react-todo-list:tasks';

function loadTasks() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return [];
    }

    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(
      (task) =>
        task &&
        typeof task.id === 'number' &&
        typeof task.text === 'string' &&
        typeof task.checked === 'boolean'
    );
  } catch {
    return [];
  }
}

export function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [currentFilter, setCurrentFilter] = useState('all');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage failures (private mode, quota, etc.).
    }
  }, [tasks]);

  const addTask = (taskText) => {
    const text = taskText.trim();
    if (text === '') {
      return;
    }

    setTasks((previousTasks) => {
      const newId = previousTasks.reduce((maxId, task) => Math.max(maxId, task.id), 0) + 1;
      return [...previousTasks, { id: newId, text, checked: false }];
    });
  };

  const toggleTask = (taskId) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId ? { ...task, checked: !task.checked } : task
      )
    );
  };

  const saveTask = (taskId, newText) => {
    const text = newText.trim();
    if (text === '') {
      return;
    }

    setTasks((previousTasks) =>
      previousTasks.map((task) => (task.id === taskId ? { ...task, text } : task))
    );
  };

  const deleteTask = (taskId) => {
    setTasks((previousTasks) => previousTasks.filter((task) => task.id !== taskId));
  };

  const { filteredTasks, totalTasksCount, activeTasksCount, completedTasksCount } = useMemo(() => {
    const activeTasks = tasks.filter((task) => !task.checked);
    const completedTasks = tasks.filter((task) => task.checked);

    let visibleTasks = tasks;
    if (currentFilter === 'active') {
      visibleTasks = activeTasks;
    } else if (currentFilter === 'completed') {
      visibleTasks = completedTasks;
    }

    return {
      filteredTasks: visibleTasks,
      totalTasksCount: tasks.length,
      activeTasksCount: activeTasks.length,
      completedTasksCount: completedTasks.length,
    };
  }, [tasks, currentFilter]);

  return (
    <div className="flex min-h-screen w-full items-center justify-center p-6">
      <div className="w-[600px] max-w-full rounded-3xl bg-shell p-2 outline-2 outline-solid outline-white">
        <HeaderSection
          totalTasksCount={totalTasksCount}
          activeTasksCount={activeTasksCount}
          completedTasksCount={completedTasksCount}
        />
        <InputSection onAddTask={addTask} />
        <TaskSection
          tasks={filteredTasks}
          onToggleTask={toggleTask}
          onSaveTask={saveTask}
          onDeleteTask={deleteTask}
          currentFilter={currentFilter}
          onFilterChange={setCurrentFilter}
        />
      </div>
    </div>
  );
}
