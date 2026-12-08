import {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  getStudentStats,
} from "../services/studentService.js";

export const create = async (req, res, next) => {
  try {
    const student = await createStudent(req.body);

    return res.status(201).json({
      success: true,
      message: "Student created successfully",
      student,
    });
  } catch (error) {
    next(error);
  }
};

export const getAll = async (req, res, next) => {
  try {
    const students = await getAllStudents(req.query);

    return res.status(200).json({
      success: true,
      count: students.length,
      students,
    });
  } catch (error) {
    next(error);
  }
};

export const getById = async (req, res, next) => {
  try {
    const student = await getStudentById(req.params.id);

    return res.status(200).json({
      success: true,
      student,
    });
  } catch (error) {
    next(error);
  }
};

export const update = async (req, res, next) => {
  try {
    const student = await updateStudent(req.params.id, req.body);

    return res.status(200).json({
      success: true,
      message: "Student updated successfully",
      student,
    });
  } catch (error) {
    next(error);
  }
};

export const remove = async (req, res, next) => {
  try {
    const student = await deleteStudent(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Student deleted successfully",
      student,
    });
  } catch (error) {
    next(error);
  }
};

export const stats = async (req, res, next) => {
  try {
    const statistics = await getStudentStats();

    return res.status(200).json({
      success: true,
      statistics,
    });
  } catch (error) {
    next(error);
  }
};
