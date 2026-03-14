import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./App.css";
import { useTasks } from "./hooks/useTasks";

import Header from "./components/Header";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const { tasks, addTask, editTask, deleteTask, completedToggle } = useTasks();
  return (
    <>
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow p-4">
              <Header />
              <TodoForm addTask={addTask} />
              <TodoList
                tasks={tasks}
                completedToggle={completedToggle}
                editTask={editTask}
                deleteTask={deleteTask}
              />
            </div>
          </div>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;
