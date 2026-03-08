import { eq } from "drizzle-orm";
import { db } from "../db";
import { NewUser, users } from "../db/schema";
import { HttpException } from "../exception/http-exceptions";
import argon2 from "argon2";
import { v4 as uuidv4 } from "uuid";
import { token } from "morgan";
import { jwtSecret } from "../config/secrets";
import jwt from "jsonwebtoken";

export const registerService = async (
  first_name: string,
  last_name: string,
  email: string,
  password: string,
) => {
  const existingUser = await findUserByEmail(email);
  if (existingUser !== null) {
    throw new HttpException(400, "User with this email already exists");
  }

  const hashedPassword = await argon2.hash(password);

  const newUser: NewUser = {
    id: uuidv4(),
    fullName: `${first_name} ${last_name}`,
    email,
    hashedPassword,
  };
  await db.insert(users).values(newUser);
  return true;
};

export const findUserByEmail = async (email: string) => {
  const user = await db.select().from(users).where(eq(users.email, email));
  return user.length > 0 ? user[0] : null;
};

export const loggedInUser = async (email: string, password: string) => {
  const user = await findUserByEmail(email);
  if (user === null) {
    throw new HttpException(404, "User not found");
  }
  const isValidPassword = await argon2.verify(user.hashedPassword, password);
  if (!isValidPassword) {
    throw new HttpException(401, "Invalid email or password");
  }
  const token = jwt.sign({ userId: user.id }, jwtSecret!, {
    expiresIn: "7d",
  });
  const { hashedPassword, ...userWithoutPassword } = user;
  return {
    user: userWithoutPassword,
    token: token,
  };
};

export const logoutService = async (userId: string) => {
  await db
    .update(users)
    .set({ lastSeen: new Date() })
    .where(eq(users.id, userId));
  return true;
};
