import "dotenv/config";
import { prisma } from "../config/prisma.js";
import { hashPassword } from "../utils/hashPassword.js";

const createAdmin = async () => {
  const name = process.env.ADMIN_NAME;
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!name || !email || !password) {
    throw new Error("Admin environment variables are required.");
  }

  const hashedPassword = await hashPassword(password);

  await prisma.user.upsert({
    where: { email },
    update: {
      name,
      password: hashedPassword,
      role: "admin",
    },
    create: {
      name,
      email,
      password: hashedPassword,
      role: "admin",
    },
  });

  console.log("Admin account created successfully.");
};

try {
  await createAdmin();
} catch (error) {
  console.error("Admin seeding failed:", error.message);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
