import { Request, Response } from "express";
import { asyncHandler } from "../utils/async-handler";
import {
  createConversationService,
  getConversationsService,
  getUsersService,
  getUserStatusService,
} from "../service/users-service";
import { User } from "../types/users";
import { ApiResponse } from "../utils/apiresponse";
import { HttpException } from "../exception/http-exceptions";

export const getUsers = asyncHandler(async (req: Request, res: Response) => {
  let limit = parseInt(req.query.limit as string) || 10;
  let page = parseInt(req.query.page as string) || 1;

  limit = limit < 1 ? 10 : Math.min(limit, 20);
  page = page < 1 ? 1 : Math.max(page, 1);

  limit -= 1;
  page -= 1;

  const users: User[] = await getUsersService({ limit, page });

  return res
    .status(200)
    .json(new ApiResponse(200, users, "Users fetched successfully"));
});

export const getUserStatus = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.params.id as string;

    if (!userId) {
      throw new HttpException(400, "User ID is required");
    }

    // call service to get user status
    const userStatus = await getUserStatusService(userId);

    return res
      .status(200)
      .json(
        new ApiResponse(200, userStatus, "User status fetched successfully"),
      );
  },
);

export const createConversation = asyncHandler(
  async (req: Request, res: Response) => {
    let { type, userIds } = req.body;
    userIds = userIds as string[];
    // userIds should be an array of user IDs
    if (!userIds || userIds.length < 2) {
      throw new HttpException(400, "At least two user IDs are required");
    }

    if (!type || (type !== "private" && type !== "group")) {
      throw new HttpException(
        400,
        "Conversation type must be 'private' or 'group'",
      );
    }

    // call service to create conversation between userId1 and userId2
    const conversation = await createConversationService({ type, userIds });

    return res
      .status(201)
      .json(
        new ApiResponse(201, conversation, "Conversation created successfully"),
      );
  },
);

export const getConversations = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.query.userId as string;

    if (!userId) {
      throw new HttpException(400, "User ID is required");
    }
    // call service to get conversations for the user
    const conversations = await getConversationsService(userId);

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          conversations,
          "Conversations fetched successfully",
        ),
      );
  },
);
