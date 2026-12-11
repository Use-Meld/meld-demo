from pydantic import BaseModel


class TaskCreate(BaseModel):
    name: str


class TaskUpdate(BaseModel):
    done: bool


class Task(BaseModel):
    id: int
    name: str
    done: bool = False
