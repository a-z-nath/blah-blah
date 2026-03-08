export type Conversation = {
  id: string;
  type: "private" | "group";
  createdAt: Date;
};

export type ConversationWithMembers = Conversation & {
  members: {
    userId: string;
    fullName: string;
    email: string;
  }[];
};

export type NewConversation = Omit<Conversation, "id" | "createdAt">;
