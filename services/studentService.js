import { prisma } from "../config/prisma.js";

export const createStudent = async (studentData) => {
  return await prisma.student.create({
    data: studentData,
  });
};

export const getAllStudents = async (filters) => {
  const where = {};

  if (filters.name) {
    where.name = {
      contains: filters.name,
      mode: "insensitive",
    };
  }

  if (filters.course) {
    where.course = {
      contains: filters.course,
      mode: "insensitive",
    };
  }

  if (filters.status) {
    where.status = filters.status;
  }

  if (filters.minGpa !== undefined) {
    where.gpa = {
      gte: Number(filters.minGpa),
    };
  }

  return await prisma.student.findMany({
    where,
    orderBy: {
      id: "asc",
    },
  });
};

export const getStudentById = async (id) => {
  const student = await prisma.student.findUnique({
    where: { id: Number(id) },
  });

  if (!student) {
    const error = new Error("Student not found");
    error.statusCode = 404;
    throw error;
  }

  return student;
};

export const updateStudent = async (id, studentData) => {
  await getStudentById(id);

  return await prisma.student.update({
    where: { id: Number(id) },
    data: studentData,
  });
};

export const deleteStudent = async (id) => {
  const student = await getStudentById(id);

  await prisma.student.delete({
    where: { id: Number(id) },
  });

  return student;
};

export const getStudentStats = async () => {
  const [total, active, inactive, average, courses] = await Promise.all([
    prisma.student.count(),
    prisma.student.count({ where: { status: "active" } }),
    prisma.student.count({ where: { status: "inactive" } }),
    prisma.student.aggregate({
      _avg: { gpa: true },
    }),
    prisma.student.groupBy({
      by: ["course"],
      _count: { _all: true },
    }),
  ]);

  return {
    total,
    active,
    inactive,
    averageGpa: average._avg.gpa || 0,
    studentsPerCourse: courses.map((item) => ({
      course: item.course,
      count: item._count._all,
    })),
  };
};
