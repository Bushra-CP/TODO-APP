import { useState } from "react";
import type { Task } from "../types/Task";

interface TodoListProps {
  tasks: Task[];
  completedToggle: (index: number) => void;
  editTask: (
    task: { taskName: string; dueDate: string },
    index: number,
  ) => void;
  deleteTask: (index: number) => void;
}

function TodoList({
  tasks,
  completedToggle,
  editTask,
  deleteTask,
}: TodoListProps) {
  const [taskName, setTaskName] = useState("");
  const [dueDate, setDueDate] = useState("");

  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const handleEdit = (index: number) => {
    setEditingIndex(index);
    setTaskName(tasks[index].taskName);
    setDueDate(tasks[index].dueDate);
  };

  const saveEdit = (i: number) => {
    const editedTask: { taskName: string; dueDate: string } = {
      taskName,
      dueDate,
    };

    editTask(editedTask, i);
    setTaskName("");
    setDueDate("");
    setEditingIndex(null);
  };

  return (
    <div
      className={`${tasks.length ? "mt-4 rounded shadow-sm border border-info" : "none"}`}
    >
      <ul className="list-group">
        {tasks.map((taskItem, index) => (
          <li className="list-group-item d-flex justify-content-between align-items-center">
            {editingIndex === index ? (
              //edit task
              <>
                <input
                  type="text"
                  className="form-control border-0 shadow-none"
                  value={taskName}
                  onChange={(e) => setTaskName(e.target.value)}
                />

                <input
                  type="datetime-local"
                  className="form-control form-control-sm border-0 shadow-none"
                  style={{ width: "170px" }}
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                />

                <button
                  className="btn btn-outline-primary btn-sm me-2"
                  onClick={() => saveEdit(index)}
                >
                  Save
                </button>
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => setEditingIndex(null)}
                >
                  Cancel
                </button>
              </>
            ) : (
              //show task
              <>
                <div className="form-check">
                  <input
                    className="form-check-input border border-success"
                    type="checkbox"
                    checked={taskItem.status === "Completed"}
                    onChange={() => completedToggle(index)}
                  />

                  {taskItem.status == "Completed" ? (
                    <>
                      <label className="form-check-label ms-2 text-decoration-line-through text-muted">
                        {taskItem.taskName}
                      </label>
                      <span className="text-success ms-2">
                        {taskItem.status}
                      </span>
                    </>
                  ) : (
                    <label className="form-check-label ms-2 text-decoration-none text-muted">
                      {taskItem.taskName}
                    </label>
                  )}
                </div>

                <div>
                  {taskItem.status !== "Completed" && (
                    <button
                      className="btn btn-outline-primary btn-sm me-2"
                      onClick={() => handleEdit(index)}
                    >
                      <i className="bi bi-pencil"></i>
                    </button>
                  )}

                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => deleteTask(index)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
