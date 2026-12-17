import TaskItem from "./TaskItem";
import type { Task } from "../types/Task";
import AddNewButton from "./AddNewButton";
import { useState } from "react";
import AddNewForm from "./AddNewForm";
type taskListProps = {
  taskList: Task[];
  onToggleCompleted: (id: string) => void;
};

const Tasklist = ({ taskList, onToggleCompleted }: taskListProps) => {
  const [addingNewTask, setAddingNewTask] = useState<boolean>(false);

  const toggleAddNew = () => {
    setAddingNewTask(!addingNewTask);
  };

  return (
    <div>
      <div className="mt-5"></div>
      {addingNewTask ? (
        <AddNewForm toggleAddNew={toggleAddNew} taskList={taskList} />
      ) : (
        <div>
          <h2>Tasks</h2>
          <AddNewButton toggleAddNew={toggleAddNew} />
          <div className="flex flex-col gap-4 mt-5">
            {taskList.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggleCompleted={onToggleCompleted}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasklist;
