import { use, useId, useState } from "react";
import type { Task } from "../types/Task";
import Tasklist from "./Tasklist";

type AddNewFormProps = {
  taskList: Task[];
  toggleAddNew: () => void;
};

const AddNewForm = ({ toggleAddNew, taskList }: AddNewFormProps) => {
  const randomId = useId();

  console.log(randomId);

  const todaysDate = () => {
    const now = new Date();
    const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()];
    return today.join("-");
  };

  const [newTask, setNewTask] = useState<Task>({
    id: randomId,
    title: null,
    desc: null,
    deadline: todaysDate(),
    completed: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    taskList.push(newTask);
    setNewTask({
      id: randomId,
      title: null,
      desc: null,
      deadline: todaysDate(),
      completed: false,
    });
    toggleAddNew();
  };

  return (
    <div className="mt-5">
      <h1>Add new task</h1>

      <div className="mt-5 w-3/4">
        <form
          className="flex flex-col gap-5 "
          onSubmit={(e) => handleSubmit(e)}
        >
          <input
            type="text"
            placeholder="Task title"
            className="border rounded p-1"
            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
          />
          <input
            type="text"
            className="border rounded p-1"
            placeholder="Task description"
            onChange={(e) => setNewTask({ ...newTask, desc: e.target.value })}
          />
          <input
            type="date"
            className="border rounded p-1"
            placeholder="Task deadline"
            onChange={(e) =>
              setNewTask({ ...newTask, deadline: e.target.value })
            }
          />
          <div className="flex flex-col items-start gap-3">
            <button
              type="submit"
              className="rounded-xl bg-violet-200 px-3 py-2"
            >
              Submit
            </button>
            <button
              className="rounded-xl bg-red-200 px-3 py-2"
              onClick={() => toggleAddNew()}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddNewForm;
