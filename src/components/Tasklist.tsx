import TaskItem from "./TaskItem";
import type { Task } from "../types/Task";

type taskListProps = {
  taskList: Task[],
  onToggleCompleted: (id: number) => void;
}

const Tasklist = ({taskList, onToggleCompleted} : taskListProps) => {
  
  

  return (
    <div>
      <div className="mt-5">
        <h2>Tasks</h2>
      </div>
      <div className="flex flex-col gap-4 mt-5 bg-green-50">
        {taskList.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggleCompleted={onToggleCompleted}
          />
        ))}
      </div>
    </div>
  );
};

export default Tasklist;
