from fastapi import APIRouter, Depends, HTTPException

from models.task import Task, TaskOut, TaskStatus
from routers.auth import current_user
from sample import examples

router = APIRouter(prefix="/tasks", tags=["tasks"])
tasks = {}


@router.get("/", response_model=list[TaskOut])
def get_tasks():
    return list(tasks.values())


@router.post("/", response_model=TaskOut, status_code=201, dependencies=[Depends(current_user)])
def create_task(task: Task):
    task_id = len(tasks) + 1
    new_task = {"id": task_id, **task.model_dump()}
    tasks[task_id] = new_task
    return new_task


@router.get("/{task_id}", response_model=TaskOut)
def get_task(task_id: int):
    if task_id not in tasks:
        raise HTTPException(status_code=404, detail="Задача не найдена")
    return tasks[task_id]


@router.patch("/{task_id}", response_model=TaskOut, dependencies=[Depends(current_user)])
def change_status(task_id: int, status: TaskStatus):
    task = get_task(task_id)
    task["is_completed"] = status.is_completed
    return task


for example in examples:
    create_task(example)
