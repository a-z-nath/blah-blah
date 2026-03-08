import { Request, Response } from "express";
import { asyncHandler } from "../utils/async-handler";
import {
  getMessagesService,
  sendMessageService,
} from "../service/messages-service";
import { ApiResponse } from "../utils/apiresponse";
import { HttpException } from "../exception/http-exceptions";

export const sendMessage = asyncHandler(async (req: Request, res: Response) => {
  const { conversationId, senderId, content } = req.body;

  // Validate input
  if (!conversationId || !senderId || !content) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const result = await sendMessageService({
    conversationId,
    senderId,
    content,
  });

  return res
    .status(200)
    .json(new ApiResponse(200, result, "Message sent successfully"));
});

export const getMessages = asyncHandler(async (req: Request, res: Response) => {
  const { conversationId } = req.params;
  let { limit, page } = req.query;
  let l = limit ? parseInt(limit as string, 10) : 20; // Default to 20 messages per page
  let p = page ? parseInt(page as string, 10) : 1; // Default to page 1

  if (!conversationId || typeof conversationId !== "string") {
    throw new HttpException(400, "Conversation ID is required");
  }

  // Implement logic to get messages for the conversation
  const messages = await getMessagesService(conversationId, l, p);

  return res
    .status(200)
    .json(new ApiResponse(200, messages, "Messages retrieved successfully"));
});
