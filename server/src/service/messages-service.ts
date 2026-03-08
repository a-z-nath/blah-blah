import { messages, NewMessage } from "../db/schema";
import { v4 as uuidv4 } from "uuid";
import { db } from "../db";
import { desc, eq } from "drizzle-orm";
export const sendMessageService = async ({
  conversationId,
  senderId,
  content,
}: {
  conversationId: string;
  senderId: string;
  content: string;
}) => {
  const newMessage: NewMessage = {
    id: uuidv4(),
    conversationId,
    senderId,
    content,
    timestamp: new Date(),
    status: "sent",
  };

  // Example pseudo-code:
  const result = await db.insert(messages).values(newMessage).returning();

  // You might also want to emit a real-time event to notify other users in the conversation
  return result;
};

export const getMessagesService = async (
  conversationId: string,
  limit: number,
  page: number,
) => {
  //
  const result = await db
    .select()
    .from(messages)
    .where(eq(messages.conversationId, conversationId))
    .orderBy(desc(messages.timestamp))
    .limit(limit)
    .offset((page - 1) * limit);

  return result;
};
