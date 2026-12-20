import { prisma } from "../config/prisma.js";

export const findUserByUsername = async (username: string) => {
  const usuario = await prisma.user.findUnique({
    where: {
      username,
    },
  });

  return usuario;
};

export const createUser = async (username: string) => {
  await prisma.user.create({
    data: {
      username,
    },
  });

  return findUserByUsername(username);
};
