import express from "express";
import { createTeacher, getAllTeachers, deleteTeacher } from "../teacher.controller.js";

const router = express.Router();

router.post("/create", createTeacher);
router.get("/all", getAllTeachers);
router.delete("/delete/:id", deleteTeacher);

export default router;