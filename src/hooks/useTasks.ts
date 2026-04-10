import { useState, useEffect } from 'react';
import { Task } from '../types';
import { generateEnergySavingStrategy } from '../services/gemini';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('lazyflow_tasks');
    return saved ? JSON.parse(saved) : [];
  });

  // Persist tasks to local storage whenever they change
  useEffect(() => {
    localStorage.setItem('lazyflow_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = async (taskData: Omit<Task, 'id' | 'completed' | 'subTasks' | 'createdAt'>) => {
    const taskId = crypto.randomUUID();
    const newTask: Task = {
      ...taskData,
      id: taskId,
      completed: false,
      subTasks: [],
      createdAt: Date.now()
    };
    
    setTasks(prev => [newTask, ...prev]);

    // Fetch AI-generated lazy strategy in the background
    try {
      const strategy = await generateEnergySavingStrategy(taskData.title);
      if (strategy) {
        setTasks(prev => prev.map(t => 
          t.id === taskId ? { ...t, lazyStrategy: strategy } : t
        ));
      }
    } catch (error) {
      console.error("Failed to auto-generate strategy:", error);
    }
  };

  const toggleTask = (id: string, onComplete?: () => void) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const newCompleted = !t.completed;
        if (newCompleted && onComplete) {
          onComplete();
        }
        return { ...t, completed: newCompleted };
      }
      return t;
    }));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const updateTask = (taskId: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(t => 
      t.id === taskId ? { ...t, ...updates } : t
    ));
  };

  const clearTasks = () => {
    setTasks([]);
  };

  const pendingTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  return {
    tasks,
    pendingTasks,
    completedTasks,
    addTask,
    toggleTask,
    deleteTask,
    updateTask,
    clearTasks
  };
}
