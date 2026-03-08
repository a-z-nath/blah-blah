import { Router, Request, Response } from "express";
import {
  createConversation,
  getConversations,
  getUsers,
} from "../controller/users-controller";

const usersRoute = Router();

usersRoute.get("/users", getUsers);

usersRoute.get("/users/:id/status", (req: Request, res: Response) => {
  const userId = req.params.id;
  res.json({ message: `User with id ${userId} status` });
});

usersRoute.post("/conversations", createConversation);
usersRoute.get("/conversations", getConversations);

export default usersRoute;
