export type Task = {
  id: number;
  name: string;
  done: boolean;
};

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, {
    ...init,
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) throw new Error(`${init?.method ?? "GET"} ${path} failed: ${res.status}`);
  return res.status === 204 ? (undefined as T) : res.json();
}

export function listTasks(): Promise<Task[]> {
  return request("/tasks");
}

export function createTask(title: string): Promise<Task> {
  return request("/tasks", { method: "POST", body: JSON.stringify({ name: title }) });
}

export function setDone(id: number, done: boolean): Promise<Task> {
  return request(`/tasks/${id}`, { method: "PATCH", body: JSON.stringify({ done }) });
}

export function deleteTask(id: number): Promise<void> {
  return request(`/tasks/${id}`, { method: "DELETE" });
}
