import { BrowserRouter, Routes, Route } from "react-router";
import Nav from "../src/components/Nav";
import "./main.css";
import Tasklist from "../src/components/Tasklist.tsx";
import Dashboard from "../src/components/Dashboard.tsx";
import { useState } from "react";
import burgerBar from "../src/burger-bar.png";
import type { Task } from "./types/Task.tsx";
import tasks from "./Tasks.tsx";

function App() {
  const [toggleNav, setToggleNav] = useState(false);

  const [taskList, setTaskList] = useState<Task[]>(tasks);

  const toggleCompleted = (id: number) => {
    setTaskList((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  return (
    <div className="mx-10 font-montserrat">
      <BrowserRouter>
        <button onClick={() => setToggleNav(!toggleNav)}>
          <img
            src={burgerBar}
            alt="Avaa tai sulje navigaatio"
            className="h-5 mt-10"
          />
        </button>
        {toggleNav && <Nav />}
        <Routes>
          <Route path="/" element={<Dashboard taskList={taskList} onToggleCompleted={toggleCompleted}/>} />
          <Route
            path="/tasks"
            element={<Tasklist taskList={taskList} onToggleCompleted={toggleCompleted}/>}
          />
          {/* <Route path="/calendar" element={<Calendar />} /> */}
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
