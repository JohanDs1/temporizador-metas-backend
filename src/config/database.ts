import dotenv from "dotenv";
import { prisma } from "./prisma.js";

dotenv.config();

export const checkDatabaseConnection = async () => {
  try {
    const result = await prisma.$queryRaw`
      SELECT NOW() AS fecha
    `;
    await prisma.$connect();

    console.log("¡Prisma conectado correctamente!", result);
  } catch (error) {
    console.error("Error conectando Prisma:", error);
  } finally {
    await prisma.$disconnect();
  }
};
