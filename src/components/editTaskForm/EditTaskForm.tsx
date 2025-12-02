import { useContext, useState } from "react";
import type { FormEvent } from 'react';
import { KanbanContext } from "../../context/KanbanContext";
import type { Task } from "../../types/kanban";
import './editTaskForm.css';

interface EditTaskFormProps {
    task: Task;
    setIsEditing: (isEditing: boolean) => void;
}

export const EditTaskForm = ({ task, setIsEditing }: EditTaskFormProps) => {
    const [taskTitle, setTaskTitle] = useState(task.title);
    
    const context = useContext(KanbanContext);
    
    if (!context) {
      throw new Error("EditTaskForm used outside KanbanProvider");
    }
    
    const { editTask } = context;

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        if (taskTitle.trim() === "") return;

        editTask(task.id, taskTitle);
        setIsEditing(false);
    }

    return (
        <div className="edit-task-overlay">
            <div className="edit-task-form">
                <h3>Editar Tarea</h3>

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Título de la tarea..."
                        value={taskTitle}
                        onChange={(event) => setTaskTitle(event.target.value)}
                        className="edit-task-input"
                        autoFocus
                    />

                    <div className="form-actions">
                        <button type="submit" className="save-task-button">Guardar</button>

                        <button type="button" className="cancel-button" onClick={() => setIsEditing(false)}>Cancelar</button>
                    </div>
                </form>
            </div>
        </div>
    );
}