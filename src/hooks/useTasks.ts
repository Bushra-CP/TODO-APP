import { useState } from "react";
import { useEffect } from "react";
import type { Task } from "../types/Task";
import { toast } from "react-toastify";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);

  //add new task
  const addTask = (task: Task) => setTasks((prevTasks) => [...prevTasks, task]);

  //edit task
  const editTask = (
    task: { taskName: string; dueDate: string },
    index: number,
  ) =>
    setTasks((prevTasks) =>
      prevTasks.map((taskItem, i) =>
        i === index
          ? {
              ...taskItem,
              taskName: task.taskName,
              dueDate: task.dueDate,
            }
          : taskItem,
      ),
    );

  //delete task
  const deleteTask = (index: number) =>
    setTasks((prevTasks) => prevTasks.filter((_, i) => i !== index));

  //toggle task completed
  const completedToggle = (index: number) =>
    setTasks((prevTasks) =>
      prevTasks.map((taskItem, i) =>
        i === index
          ? {
              ...taskItem,
              status: taskItem.status === "Completed" ? "Pending" : "Completed",
            }
          : taskItem,
      ),
    );

  //check for overdue tasks
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();

      tasks.forEach((taskItem, index) => {
        if (
          taskItem.status !== "Completed" &&
          taskItem.dueDate &&
          new Date(taskItem.dueDate) <= now
        ) {
          toast.warning(`Task overdue: ${taskItem.taskName}`, {
            toastId: index,
          });
        }
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [tasks]);

  return {
    tasks,
    addTask,
    editTask,
    deleteTask,
    completedToggle,
  };
}
