import { FormEvent, useEffect, useState } from "react";
import { Task, createTask, deleteTask, listTasks, setDone } from "./api";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    listTasks().then(setTasks).catch((e) => setError(e.message));
  }, []);

  async function add(event: FormEvent) {
    event.preventDefault();
    if (!title.trim()) return;
    try {
      const task = await createTask({ name: title.trim() });
      setTasks([...tasks, task]);
      setTitle("");
      setError("");
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function toggle(task: Task) {
    const updated = await setDone(task.id, !task.done);
    setTasks(tasks.map((t) => (t.id === task.id ? updated : t)));
  }

  async function remove(task: Task) {
    await deleteTask(task.id);
    setTasks(tasks.filter((t) => t.id !== task.id));
  }

  return (
    <main>
      <h1>TaskBoard</h1>
      <form onSubmit={add}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="What needs doing?" />
        <button type="submit">Add</button>
      </form>
      {error && <p className="error">{error}</p>}
      <ul>
        {tasks.map((task) => (
          <li key={task.id} className={task.done ? "done" : ""}>
            <label>
              <input type="checkbox" checked={task.done} onChange={() => toggle(task)} />
              {task.title}
            </label>
            <button onClick={() => remove(task)} aria-label={`Delete ${task.title}`}>×</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
