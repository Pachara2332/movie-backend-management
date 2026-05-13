import { prisma } from "../../configs/prisma";

export const getUserByUsername = async (username: string) => {
  return prisma.user.findUnique({
    where: { username },
  });
};

export const getUserById = async (id: number) => {
  return prisma.user.findUnique({
    where: { id },
  });
};

export const countUsers = async () => {
  return prisma.user.count();
};

export const createUser = async (data: {
  username: string;
  passwordHash: string;
  role: import("@prisma/client").UserRole;
}) => {
  return prisma.user.create({
    data,
  });
};
