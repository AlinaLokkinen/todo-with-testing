import { useState } from "react";
import type { Task } from "../types/Task";
import ToggleCompletedButton from "./ToggleCompletedButton";

type TaskItemProps = {
  task: Task;
  onToggleCompleted: (id: string) => void;
};

const TaskItem = ({ task, onToggleCompleted }: TaskItemProps) => {
  const now = new Date();
  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1),
    String(now.getDate()),
  ];

  const [showFullTask, setShowFullTask] = useState<boolean>(false);

  const reverseDeadline = task.deadline.split("-").reverse().join(".");

  return (
    <div className="flex justify-between bg-violet-100 rounded-xl p-3">
      <button
        className="w-3/4 text-left"
        onClick={() => setShowFullTask(!showFullTask)}
      >
        {showFullTask ? (
          <div>
            <div className="min-w-0 pr-3 flex flex-col ">
              <p className="text-sm">{task.title}</p>
              {today.join("-") > task.deadline ? (
                <p className="text-red-600 text-xs">{reverseDeadline}</p>
              ) : (
                <p className="text-xs">{reverseDeadline}</p>
              )}
              <p className="text-xs my-3">{task.desc}</p>
            </div>
          </div>
        ) : (
          <div className="min-w-0 pr-3 flex flex-col ">
            <p className="text-sm truncate">{task.title}</p>
            {today.join("-") > task.deadline ? (
              <p className="text-red-600 text-xs">{reverseDeadline}</p>
            ) : (
              <p className="text-xs">{reverseDeadline}</p>
            )}
          </div>
        )}
      </button>
      <div className="self-center shrink-0">
        <ToggleCompletedButton
          task={task}
          onToggle={() => onToggleCompleted(task.id)}
        />
      </div>
    </div>
  );
};

export default TaskItem;
