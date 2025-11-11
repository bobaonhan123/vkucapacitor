/**
 * Task interface for MyTasks application
 */
export interface Task {
  id: string;        // UUID or timestamp
  title: string;     // Task name
  status: 'pending' | 'done';  // Task status
  details?: string;  // Optional task notes/description
}
