import { useEffect, useMemo, useState } from "react";
import "./App.css";
import Board from "./components/Board";
import Breadcrumbs from "./components/Breadcrumbs";
import FilterBar from "./components/FilterBar";
import TaskForm from "./components/TaskForm";
import TopBar from "./components/TopBar";
import { addDays, differenceInDays, toDateKey } from "./utils/dateUtils";

const emptyForm = {
  title: "",
  subject: "",
  startDate: "",
  dueDate: "",
  owner: "",
  priority: "Medium"
};

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [ownerFilter, setOwnerFilter] = useState("All executors");
  const [priorityFilter, setPriorityFilter] = useState("All tasks");
  const [mineOnly, setMineOnly] = useState(false);

  useEffect(() => {
    async function loadTasks() {
      try {
        const response = await fetch("/api/tasks");
        if (!response.ok) {
          throw new Error("Failed to load tasks.");
        }

        const data = await response.json();
        setTasks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadTasks();
  }, []);

  const owners = useMemo(() => [...new Set(tasks.map((task) => task.owner))], [tasks]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (ownerFilter !== "All executors" && task.owner !== ownerFilter) {
        return false;
      }

      if (priorityFilter !== "All tasks" && task.priority !== priorityFilter) {
        return false;
      }

      if (mineOnly && task.owner !== "All students") {
        return false;
      }

      return true;
    });
  }, [mineOnly, ownerFilter, priorityFilter, tasks]);

  const dashboard = useMemo(() => {
    if (filteredTasks.length === 0) {
      return { days: [], monthLabels: [], tasks: [] };
    }

    const sortedTasks = [...filteredTasks].sort(
      (left, right) => new Date(left.startDate) - new Date(right.startDate)
    );

    const minStart = sortedTasks.reduce(
      (min, task) => (task.startDate < min ? task.startDate : min),
      sortedTasks[0].startDate
    );
    const maxEnd = sortedTasks.reduce(
      (max, task) => (task.dueDate > max ? task.dueDate : max),
      sortedTasks[0].dueDate
    );

    const start = new Date(minStart);
    const end = new Date(maxEnd);
    const dayCount = differenceInDays(start, end) + 1;
    const days = Array.from({ length: dayCount }, (_, index) => {
      const currentDate = addDays(start, index);
      return {
        key: toDateKey(currentDate),
        dayNumber: currentDate.getDate(),
        month: currentDate.toLocaleDateString("en", { month: "long" })
      };
    });

    const monthLabels = [];
    let activeMonth = "";

    days.forEach((day, index) => {
      if (day.month !== activeMonth) {
        const nextMonthIndex = days.findIndex(
          (entry, position) => position > index && entry.month !== day.month
        );
        const span = nextMonthIndex === -1 ? days.length - index : nextMonthIndex - index;
        monthLabels.push({ label: day.month, start: index + 1, span });
        activeMonth = day.month;
      }
    });

    return { days, monthLabels, tasks: sortedTasks };
  }, [filteredTasks]);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Failed to create task.");
      }

      const createdTask = await response.json();
      setTasks((currentTasks) => [createdTask, ...currentTasks]);
      setForm(emptyForm);
      setShowForm(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function toggleTask(taskId) {
    try {
      const response = await fetch(`/api/tasks/${taskId}/toggle`, { method: "PATCH" });
      if (!response.ok) {
        throw new Error("Failed to update task.");
      }

      const updatedTask = await response.json();
      setTasks((currentTasks) =>
        currentTasks.map((task) => (task.id === updatedTask.id ? updatedTask : task))
      );
    } catch (err) {
      setError(err.message);
    }
  }

  function handleFormChange(field, value) {
    setForm((currentForm) => ({ ...currentForm, [field]: value }));
  }

  return (
    <main className="dashboard-page">
      <TopBar onToggleForm={() => setShowForm((value) => !value)} />
      {/* <Breadcrumbs /> */}
      <FilterBar
        ownerFilter={ownerFilter}
        owners={owners}
        priorityFilter={priorityFilter}
        mineOnly={mineOnly}
        onOwnerChange={setOwnerFilter}
        onPriorityChange={setPriorityFilter}
        onMineOnlyChange={() => setMineOnly((value) => !value)}
      />

      {showForm ? (
        <TaskForm form={form} submitting={submitting} onChange={handleFormChange} onSubmit={handleSubmit} />
      ) : null}

      {error ? <p className="status-message">{error}</p> : null}

      <Board
        loading={loading}
        days={dashboard.days}
        monthLabels={dashboard.monthLabels}
        tasks={dashboard.tasks}
        onToggleTask={toggleTask}
      />
    </main>
  );
}
