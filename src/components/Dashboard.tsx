import type { Task } from "../types/Task";
import TaskItem from "./TaskItem";
import { Link } from "react-router";

type DashboardProps = {
  taskList: Task[];
  onToggleCompleted: (id: string) => void;
};

const Dashboard = ({ taskList, onToggleCompleted }: DashboardProps) => {
  const now = new Date();
  const date = [now.getDate(), String(now.getMonth() + 1), now.getFullYear()];
  const compareToday = date.reverse().join("-");
  const today = date.reverse().join(".");
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ];
  const dayOfWeek = days[now.getDay()]
  taskList.map((t) => console.log("deadline:", typeof t.deadline));

  const todaysTasks: Task[] = taskList.filter(
    (t) => t.deadline == compareToday && t.completed == false,
  );

  return (
    <div className="mt-10">
      <div className="flex flex-col items-center">
        <h1 className="text-4xl">Welcome!</h1>
        <p className="text-xs mt-2">
          {dayOfWeek}, {today}
        </p>
      </div>
      <div>
        {todaysTasks.length > 0 ? (
          <div className="mt-20 font-medium flex flex-col gap-4">
            <h3 className="text-sm">Today ({todaysTasks.length})</h3>
            <div className="flex flex-col gap-4 text-xs">
              {todaysTasks.map((t) => (
                <TaskItem
                  onToggleCompleted={onToggleCompleted}
                  task={t}
                  key={t.id}
                />
              ))}
            </div>
          </div>
        ) : (
          <p className="mt-20">No tasks due today!</p>
        )}
      </div>
      <div className="text-xs mt-3">
        <Link to={"/tasks"}>See all</Link>
      </div>
    </div>
  );
};

export default Dashboard;
