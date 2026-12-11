from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.schemas import Task, TaskCreate, TaskUpdate

app = FastAPI(title="TaskBoard API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Kept in memory: this app only exists to show Meld at work.
tasks: dict[int, Task] = {}
next_id = 1


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.get("/api/tasks", response_model=list[Task])
def list_tasks():
    return list(tasks.values())


@app.post("/api/tasks", response_model=Task, status_code=201)
def create_task(body: TaskCreate):
    global next_id
    task = Task(id=next_id, title=body.title)
    tasks[task.id] = task
    next_id += 1
    return task


@app.patch("/api/tasks/{task_id}", response_model=Task)
def update_task(task_id: int, body: TaskUpdate):
    task = tasks.get(task_id)
    if task is None:
        raise HTTPException(status_code=404, detail="Task not found")
    task.done = body.done
    return task


@app.delete("/api/tasks/{task_id}", status_code=204)
def delete_task(task_id: int):
    if tasks.pop(task_id, None) is None:
        raise HTTPException(status_code=404, detail="Task not found")
