import { Router, Request, Response } from "express";
import { sendMessage } from "../controller/messages-controller";

const messagesRoute = Router();

messagesRoute.post("/messages", sendMessage);

messagesRoute.get(
  "conversation/:id/messages",
  (req: Request, res: Response) => {
    res.json({ message: "Get messages" });
  },
);
