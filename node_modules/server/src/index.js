import cors from "cors";
import express from "express";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

let tasks = [
  {
    id: 1,
    title: "Outline the science fair presentation",
    subject: "Science",
    startDate: "2026-03-07",
    dueDate: "2026-03-10",
    owner: "Lab Team",
    priority: "High",
    completed: false
  },
  {
    id: 2,
    title: "Finish algebra revision sheet",
    subject: "Math",
    startDate: "2026-03-09",
    dueDate: "2026-03-12",
    owner: "Section B",
    priority: "Medium",
    completed: false
  },
  {
    id: 3,
    title: "Submit reading response",
    subject: "English",
    startDate: "2026-03-06",
    dueDate: "2026-03-08",
    owner: "All students",
    priority: "Low",
    completed: true
  }
];

app.get("/api/tasks", (_request, response) => {
  response.json(tasks);
});

app.post("/api/tasks", (request, response) => {
  const { title, subject, startDate, dueDate, owner, priority } = request.body;

  if (!title || !subject || !startDate || !dueDate || !owner || !priority) {
    response.status(400).json({ message: "All task fields are required." });
    return;
  }

  if (new Date(startDate) > new Date(dueDate)) {
    response.status(400).json({ message: "Start date must be before the deadline." });
    return;
  }

  const newTask = {
    id: Date.now(),
    title,
    subject,
    startDate,
    dueDate,
    owner,
    priority,
    completed: false
  };

  tasks = [newTask, ...tasks];
  response.status(201).json(newTask);
});

app.patch("/api/tasks/:id/toggle", (request, response) => {
  const taskId = Number(request.params.id);
  const task = tasks.find((entry) => entry.id === taskId);

  if (!task) {
    response.status(404).json({ message: "Task not found." });
    return;
  }

  task.completed = !task.completed;
  response.json(task);
});

app.listen(PORT, () => {
  console.log(`Task planner API listening on http://localhost:${PORT}`);
});
