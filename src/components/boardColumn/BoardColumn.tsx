import { TaskCard } from '../taskCard/TaskCard.tsx';
import type { Task, ColumnId } from '../../types/kanban';
import './boardColumn.css';

interface BoardColumnProps {
  title: string;
  tasks: Task[];
  columnId: ColumnId;
}

export const BoardColumn = ({ title, tasks, columnId }: BoardColumnProps) => {
  return (
    <div className="board-column">
      <h2 className="column-title">{title}</h2>
      <div className="column-content">
        {tasks.map(task => (
          <TaskCard 
            key={task.id} 
            task={task} 
            column={columnId}
          />
        ))}
        {tasks.length === 0 && (
          <p className="empty-column-msg">No hay tareas</p>
        )}
      </div>
    </div>
  );
};