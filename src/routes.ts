import { Router } from "express";
import {
  getStudent,
  getStudentById,
  registerStudent,
  deleteStudent,
  updateStudent,
} from "./controllers/controller-students";

const router = Router();

router.get("/students", getStudent);
router.post("/students", registerStudent);

router.get("/students/:id", getStudentById);
router.delete("/students/:id", deleteStudent);
router.patch("/students/:id", updateStudent);

export default router;
