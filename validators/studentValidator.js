import { z } from "zod";

export const studentSchema = z.object({
  name: z.string().min(2, "Name must contain at least 2 characters"),
  email: z.string().email("Please provide a valid email address"),
  age: z.number().int().positive("Age must be a positive integer"),
  course: z.string().min(2, "Course must contain at least 2 characters"),
  gpa: z.number().min(0).max(4, "GPA must be between 0 and 4"),
  status: z.enum(["active", "inactive"]),
});

export const updateStudentSchema = studentSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required for an update",
  });
