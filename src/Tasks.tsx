import type { Task } from "./types/Task";

const tasks: Task[] = [
  {
    id: "2",
    title: "Learn Playwright",
    desc: "All of it?",
    completed: true,
    deadline: "2027-06-15",
  },
  {
    id: "6",
    title: "List design",
    desc: "Make the list prettier (define prettier?)",
    completed: false,
    deadline: "2026-12-16",
  },
];

export default tasks;

//  {
//       id: "1",
//       title: "Buy groceries",
//       desc: "Coffee, milk, bread",
//       completed: true,
//       deadline: "2026-12-17",
//     },
//      {
//       id: "3",
//       title: "Renew podcast subscription",
//       desc: "Apparently this needs to be done manually",
//       completed: false,
//       deadline: "2026-12-31",
//     },
//     {
//       id: "4",
//       title: "Make sure old tasks' deadlines are shown as red",
//       desc: "So user knows they are late!",
//       completed: true,
//       deadline: "2026-12-02",
//     },
//     {
//       id: "5",
//       title: "Create due today list",
//       desc: "Check to see if today's tasks appear under `Due today`",
//       completed: true,
//       deadline: "2026-12-16",
//     },
//
