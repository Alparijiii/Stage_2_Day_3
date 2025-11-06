import {Request, Response} from "express";
import {prisma} from '../connection/client';

export const createUser = async (req:Request, res:Response) => {
  const { name, email } = req.body
  try {
    const user = await prisma.user.create({
      data: { name, email },
    })
    res.json(user)
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
}

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      //include: { orders: true },
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
};
