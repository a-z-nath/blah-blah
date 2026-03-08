export type User = {
  id: string;
  fullName: string;
  email: string;
  lastSeen: Date | null;
};

export type UserStatus = {
  userId: string;
  status: string;
};
