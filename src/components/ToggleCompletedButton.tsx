import wip from "../wip.png";
import done from "../done.png";
import type { Task } from "../types/Task";

type ToggleCompletedButtonProps = {
  task: Task;
  onToggle: () => void;
};

const ToggleCompletedButton = ({
  onToggle,
  task,
}: ToggleCompletedButtonProps) => {
  return (
    <div>
      <button
        type="button"
        className="w-10 h-10 flex items-center justify-center shrink-0"
        onClick={onToggle}
      >
        {task.completed == true ? (
          <img src={done} alt="Valmis" className="w-5 h-5 object-contain" data-testid={task.id}/>
        ) : (
          <img src={wip} alt="Kesken" className="w-5 h-5 object-contain" data-testid={task.id}/>
        )}
      </button>
    </div>
  );
};

export default ToggleCompletedButton;
