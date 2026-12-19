import express from "express";
import { createStudent, getAllStudents, deleteStudent } from "../student.controller.js";

const router = express.Router();

router.post("/create", createStudent);
router.get("/all", getAllStudents);
router.delete("/delete/:id", deleteStudent);

export default router;