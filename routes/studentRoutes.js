import express from "express";
import {
  create,
  getAll,
  getById,
  update,
  remove,
  stats,
} from "../controllers/studentController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
import { validateStudent } from "../middleware/validateStudent.js";
import {
  studentSchema,
  updateStudentSchema,
} from "../validators/studentValidator.js";

const router = express.Router();

router.use(authenticate);

router.get("/", getAll);
router.get("/stats", authorizeRoles("admin"), stats);
router.get("/:id", getById);

router.post(
  "/",
  authorizeRoles("admin"),
  validateStudent(studentSchema),
  create,
);

router.put(
  "/:id",
  authorizeRoles("admin"),
  validateStudent(updateStudentSchema),
  update,
);

router.patch(
  "/:id",
  authorizeRoles("admin"),
  validateStudent(updateStudentSchema),
  update,
);

router.delete("/:id", authorizeRoles("admin"), remove);

export default router;
