import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { KanbanContext } from "./KanbanContext"; 
import type { KanbanState, ApiTodoItem, ApiResponse, ColumnId, Task, TaskId } from '../types/kanban';

interface KanbanProviderProps {
  children: ReactNode;
}

export const KanbanProvider = ({ children }: KanbanProviderProps) => {
  const [tasks, setTasks] = useState<KanbanState>({
    todo: [],
    inProgress: [],
    done: [],
  });

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const localTasks = localStorage.getItem("kanbanTasks");

        if (localTasks) {
          setTasks(JSON.parse(localTasks));
        } else {
          const response = await fetch("https://dummyjson.com/todos?limit=5");
          const data: ApiResponse = await response.json();

          const initialTasks: KanbanState = {
            todo: [],
            inProgress: [],
            done: [],
          };

          data.todos.forEach((item: ApiTodoItem) => {
            const newTask: Task = {
              id: item.id,
              title: item.todo || "Tarea sin título",
              createdAt: new Date().toISOString(),
            };

            if (item.completed) {
              initialTasks.done.push(newTask);
            } else {
              initialTasks.todo.push(newTask);
            }
          });

          setTasks(initialTasks);
        }
      } catch (error) {
        console.error("Se ha producido un error al cargar las tareas:", error);
        setTasks({ todo: [], inProgress: [], done: [] });
      } finally {
        setIsLoading(false);
      }
    };

    loadTasks();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem("kanbanTasks", JSON.stringify(tasks));
    }
  }, [tasks, isLoading]);

  const addTask = (title: string) => {
    const newTask: Task = {
      id: Date.now(),
      title: title,
      createdAt: new Date().toISOString(),
    };

    setTasks((prevTasks) => ({
      ...prevTasks,
      todo: [newTask, ...prevTasks.todo],
    }));
  };

  const moveTask = (taskId: TaskId, targetColumn: ColumnId) => {
    setTasks((prevTasks) => {
      let taskToMove: Task | undefined;
      let sourceColumn: ColumnId | undefined;

for (const [columnName, columnTasks] of Object.entries(prevTasks) as [string, Task[]][]) {        const task = columnTasks.find((t) => t.id === taskId);
        if (task) {
          taskToMove = task;
          sourceColumn = columnName as ColumnId;
        }
      }

      if (!taskToMove || !sourceColumn || sourceColumn === targetColumn) {
        return prevTasks;
      }

      const newTasksState = {
        todo: [...prevTasks.todo],
        inProgress: [...prevTasks.inProgress],
        done: [...prevTasks.done],
      };

      newTasksState[sourceColumn] = newTasksState[sourceColumn].filter(
        (t) => t.id !== taskId
      );

      newTasksState[targetColumn] = [
        taskToMove,
        ...newTasksState[targetColumn],
      ];

      return newTasksState;
    });
  };

  const deleteTask = (taskId: TaskId) => { 
    setTasks((prevTasks) => {
      const newTasksState = { ...prevTasks };
      const safeTaskId = String(taskId);

      (Object.keys(newTasksState) as ColumnId[]).forEach((columnName) => {
        newTasksState[columnName] = newTasksState[columnName].filter(
          (task) => String(task.id) !== safeTaskId
        );
      });

      return newTasksState;
    });
  };

  const editTask = (taskId: TaskId, newTitle: string) => { 
    setTasks((prevTasks) => {
      const newTasksState = { ...prevTasks };
      const safeTaskId = String(taskId);

      (Object.keys(newTasksState) as ColumnId[]).forEach((columnName) => {
        newTasksState[columnName] = newTasksState[columnName].map((task) => {
          return String(task.id) === safeTaskId
            ? { ...task, title: newTitle }
            : task;
        });
      });

      return newTasksState;
    });
  };

  const contextValue = {
    tasks,
    addTask,
    moveTask,
    deleteTask,
    editTask,
  };

  return (
    <KanbanContext.Provider value={contextValue}>
      {children}
    </KanbanContext.Provider>
  );
};
