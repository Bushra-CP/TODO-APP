import type { Task } from "../types/Task";
import { useState } from "react";

interface TodoFormProps {
  addTask: (task: Task) => void;
}

function TodoForm({ addTask }: TodoFormProps) {
  const [taskName, setTaskName] = useState("");
  const [dueDate, setDueDate] = useState("");

  const [taskError, setTaskError] = useState("");
  const [dateError, setDateError] = useState("");

  const saveTask = () => {
    let valid = true;

    if (!taskName.trim()) {
      setTaskError("Task name is required");
      valid = false;
    } else {
      setTaskError("");
    }

    if (!dueDate) {
      setDateError("Due date is required");
      valid = false;
    } else if (new Date(dueDate) < new Date()) {
      setDateError("Due date cannot be in the past");
      valid = false;
    } else {
      setDateError("");
    }

    if (!valid) return;

    const newTask: Task = {
      taskName,
      dueDate,
      status: "Pending",
    };

    addTask(newTask);

    setTaskName("");
    setDueDate("");
  };

  return (
    <div className="border border-info rounded shadow-sm">
      <div className="p-3 text-start">
        <input
          type="text"
          className="form-control border-0 shadow-none"
          placeholder="Add a task ..."
          value={taskName}
          onChange={(e) => {
            setTaskName(e.target.value);
            setTaskError("");
          }}
        />

        {taskError && (
          <div className="form-text text-danger small mt-1 text-start">
            {taskError}
          </div>
        )}
      </div>
      <div className="border-top p-3">
        <div className="d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-2">
            <i className="bi bi-calendar3 text-muted"></i>

            <span className="text-muted">Due Date</span>

            <input
              type="datetime-local"
              className="form-control form-control-sm border-0 shadow-none text-muted"
              style={{ width: "180px" }}
              value={dueDate}
              onChange={(e) => {
                setDueDate(e.target.value);
                setDateError("");
              }}
            />
          </div>

          <button
            className="btn btn-sm btn-light border border-success"
            onClick={saveTask}
          >
            Add
          </button>
        </div>

        {dateError && (
          <div className="text-danger small mt-2 text-start">{dateError}</div>
        )}
      </div>
    </div>
  );
}

export default TodoForm;
