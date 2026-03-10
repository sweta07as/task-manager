
  import { Router } from "express";
  import {
    createTask,
    getTasks,
    updateTaskStatus,
    deleteTask,
  } from "../controllers/taskController";

  const router = Router();

  router.post("/", createTask);
  router.get("/", getTasks);
  router.patch("/:id", updateTaskStatus);
  router.delete("/:id", deleteTask);

  export default router;

