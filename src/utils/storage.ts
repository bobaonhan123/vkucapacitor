import { Preferences } from '@capacitor/preferences';
import type { Task } from '../types/Task';

const TASKS_KEY = 'tasks';

/**
 * Get all tasks from storage
 */
export const getTasks = async (): Promise<Task[]> => {
  try {
    const { value } = await Preferences.get({ key: TASKS_KEY });
    if (value) {
      return JSON.parse(value);
    }
    return [];
  } catch (error) {
    console.error('Error getting tasks:', error);
    return [];
  }
};

/**
 * Save tasks to storage
 */
export const saveTasks = async (tasks: Task[]): Promise<void> => {
  try {
    await Preferences.set({
      key: TASKS_KEY,
      value: JSON.stringify(tasks),
    });
  } catch (error) {
    console.error('Error saving tasks:', error);
  }
};

/**
 * Add a new task
 */
export const addTask = async (title: string, details?: string): Promise<Task[]> => {
  const tasks = await getTasks();
  const newTask: Task = {
    id: Date.now().toString(),
    title,
    status: 'pending',
    details: details || '',
  };
  const updatedTasks = [...tasks, newTask];
  await saveTasks(updatedTasks);
  return updatedTasks;
};

/**
 * Toggle task status between pending and done
 */
export const toggleTaskStatus = async (taskId: string): Promise<Task[]> => {
  const tasks = await getTasks();
  const updatedTasks = tasks.map(task =>
    task.id === taskId
      ? { ...task, status: task.status === 'pending' ? 'done' : 'pending' }
      : task
  ) as Task[];
  await saveTasks(updatedTasks);
  return updatedTasks;
};

/**
 * Delete a task
 */
export const deleteTask = async (taskId: string): Promise<Task[]> => {
  const tasks = await getTasks();
  const updatedTasks = tasks.filter(task => task.id !== taskId);
  await saveTasks(updatedTasks);
  return updatedTasks;
};
