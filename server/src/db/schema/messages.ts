import { pgTable, uuid, text, timestamp, varchar } from "drizzle-orm/pg-core";
import { users } from "./users";
import { conversations } from "./conversations";

export const messages = pgTable("messages", {
  id: uuid("id").defaultRandom().primaryKey(),
  conversationId: uuid("conversation_id")
    .notNull()
    .references(() => conversations.id, { onDelete: "cascade" }),
  senderId: uuid("sender_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  content: text("content").notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
  status: varchar("status", { length: 50 }).default("sent").notNull(), // e.g., "sent", "delivered", "read"
});

export type Message = typeof messages.$inferSelect;
export type NewMessage = typeof messages.$inferInsert;
