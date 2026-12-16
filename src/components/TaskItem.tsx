import type { Task } from "../types/Task";
import ToggleCompletedButton from "./ToggleCompletedButton";

type TaskItemProps = {
  task: Task,
  onToggleCompleted: (id: number) => void;
}

const TaskItem = ({task, onToggleCompleted}: TaskItemProps) => {
  const now = new Date();
  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1),
    String(now.getDate()),
  ];

  const reverseDeadline = task.deadline.split("-").reverse().join(".");

  return (
    <div className="bg-violet-100 rounded-xl p-3 flex justify-between ">
      <div className="min-w-0 pr-3">
        <p className="text-sm">{task.title}</p>
        {today.join("-") > task.deadline ? (
          <p className="text-red-600">{reverseDeadline}</p>
        ) : (
          <p className="">{reverseDeadline}</p>
        )}
      </div>
      <div className="self-center shrink-0">
        <ToggleCompletedButton task={task} onToggle={() => onToggleCompleted(task.id)} />
      </div>
    </div>
  );
};

export default TaskItem;
