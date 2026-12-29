import { prisma } from "../config/prisma.js";

export const findGoalsByUserId = async (userId: string) => {
  const goals = await prisma.goal.findMany({
    where: {
      userId,
      deletedAt: null,
    },
    omit: {
      deletedAt: true,
    },
    orderBy: {
      targetDate: "asc",
    },
  });

  return goals;
};

export const findGoalById = async (id: string) => {
  const goal = await prisma.goal.findUnique({
    where: {
      id,
      deletedAt: null,
    },
    omit: {
      deletedAt: true,
    },
  });

  return goal;
};

export const createGoal = async ({
  userId,
  name,
  description,
  startDate,
  targetDate,
}: {
  userId: string;
  name: string;
  description?: string | null ;
  startDate: string;
  targetDate: string;
}) => {
  const goal = await prisma.goal.create({
    data: {
      userId,
      name,
      description: description ?? null,
      startDate,
      targetDate,
    },
  });

  return findGoalById(goal.id);
};

/* export const updateGoal = async (
  id,
  userId,
  {
    name,
    description,
    startDate,
    targetDate,
    completed
  }
) => {
  const [result] = await pool.query(
    `UPDATE goals
    SET
      name = ?,
      description = ?,
      start_date = ?,
      target_date = ?,
      completed = ?
    WHERE id = ?
      AND user_id = ?
      AND deleted_at IS NULL`,
    [
      name,
      description || null,
      startDate,
      targetDate,
      completed,
      id,
      userId
    ]
  )

  if (result.affectedRows === 0) {
    return null
  }

  return findGoalById(id, userId)
} */

/* export const deleteGoal = async (id, userId) => {
  const [result] = await pool.query(
    `UPDATE goals
    SET deleted_at = CURRENT_TIMESTAMP
    WHERE id = ?
      AND user_id = ?
      AND deleted_at IS NULL`,
    [id, userId]
  )

  return result.affectedRows > 0
} */
