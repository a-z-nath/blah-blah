import { db } from "../db";
import {
  conversationMembers,
  conversations,
  messages,
  NewConversation,
  NewConversationMember,
  users,
} from "../db/schema";
import { eq, and, desc, sql } from "drizzle-orm";
import { HttpException } from "../exception/http-exceptions";
import { UserStatus } from "../types/users";
import { v4 as uuidv4 } from "uuid";

export const getUsersService = async ({
  limit,
  page,
}: {
  limit: number;
  page: number;
}) => {
  // call database to get users with pagination
  // return users
  return await db
    .select({
      id: users.id,
      fullName: users.fullName,
      email: users.email,
      lastSeen: users.lastSeen,
    })
    .from(users)
    .limit(limit)
    .offset(page * limit);
};

export const getUserStatusService = async (userId: string) => {
  // call database to get user status
  // return user status
  const user = await db
    .select({
      id: users.id,
      lastSeen: users.lastSeen,
    })
    .from(users)
    .where(eq(users.id, userId));

  if (!user) {
    throw new HttpException(404, "User not found");
  }

  // check duration since last seen and determine status
  const now = new Date();
  const lastSeen = user[0].lastSeen;
  let status = "offline";

  if (lastSeen) {
    const diff = now.getTime() - lastSeen.getTime();
    if (diff < 60 * 1000) {
      // 2 minutes
      status = "online";
    } else if (diff > 2 * 60 * 1000 && diff < 60 * 60 * 1000) {
      // 30 minutes
      status = `${Math.floor(diff / (60 * 1000))} minutes ago`;
    } else if (diff > 60 * 60 * 1000 && diff < 24 * 60 * 60 * 1000) {
      // 24 hours
      status = `${Math.floor(diff / (60 * 60 * 1000))} hours ago`;
    } else if (diff > 24 * 60 * 60 * 1000) {
      // more than 24 hours
      status = `${Math.floor(diff / (24 * 60 * 60 * 1000))} days ago`;
    }
  }

  const userStatus: UserStatus = {
    userId: user[0].id,
    status: status,
  };

  return userStatus;
};

export const createConversationService = async ({
  type,
  userIds,
}: {
  type: string;
  userIds: string[];
}) => {
  // call database to create conversation between userIds
  const conversation: NewConversation = {
    id: uuidv4(),
    type,
    createdAt: new Date(),
  };
  const newConversation = await db
    .insert(conversations)
    .values(conversation)
    .returning();
  if (!newConversation || newConversation.length === 0) {
    throw new HttpException(500, "Failed to create conversation");
  }

  // insert into conversationMembers table for each userId
  let chatMembers: NewConversationMember[] = [];
  for (const userId of userIds) {
    chatMembers.push({
      conversationId: newConversation[0].id,
      userId,
    });
  }
  await db.insert(conversationMembers).values(chatMembers);
  // return conversation
  return newConversation;
};

export const getConversationsService = async (userId: string) => {
  // get all conversations for the user from conversation_member,
  // find the latest message per conversation, join it with conversations
  // and messages to return the last message content and timestamp
  const lastMessage = db
    .select({
      conversationId: messages.conversationId,
      lastTimestamp: sql`MAX(${messages.timestamp})`.as("lastTimestamp"),
    })
    .from(messages)
    .groupBy(messages.conversationId)
    .as("last_msg");

  const result = await db
    .select({
      conversationId: conversations.id,
      type: conversations.type,
      createdAt: conversations.createdAt,
      lastMessage: messages.content,
      lastTimestamp: messages.timestamp,
    })
    .from(conversationMembers)
    .innerJoin(
      conversations,
      eq(conversationMembers.conversationId, conversations.id),
    )
    .leftJoin(lastMessage, eq(lastMessage.conversationId, conversations.id))
    .leftJoin(
      messages,
      and(
        eq(messages.conversationId, lastMessage.conversationId),
        eq(messages.timestamp, lastMessage.lastTimestamp),
      ),
    )
    .where(eq(conversationMembers.userId, userId))
    .orderBy(desc(messages.timestamp));
  return result;
};
