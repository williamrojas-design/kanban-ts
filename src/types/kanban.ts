export type TaskId = string | number;

export type ColumnId = 'todo' | 'inProgress' | 'done';

export interface Task {
  id: TaskId;
  title: string;
  createdAt: string;
}

export interface KanbanState {
  todo: Task[];
  inProgress: Task[];
  done: Task[];
}

export interface KanbanContextType {
  tasks: KanbanState;
  addTask: (title: string) => void;
  moveTask: (taskId: TaskId, targetColumn: ColumnId) => void;
  deleteTask: (taskId: TaskId) => void;
  editTask: (taskId: TaskId, newTitle: string) => void;
}

export interface ApiTodoItem {
  id: number;
  todo: string;   
  completed: boolean;
  userId: number;
}

export interface ApiResponse {
  todos: ApiTodoItem[];
  total: number;
  skip: number;
  limit: number;
}