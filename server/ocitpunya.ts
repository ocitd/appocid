"use server";

import { db } from "@/db/drizzle";
import { user, User } from "@/db/schema";
import { auth } from "@/lib/auth";
import { eq } from "drizzle-orm";
import { uuidv4 } from "zod";

// GET semua user
export async function getUsers() {
  try {
    const allUsers = await db.select().from(user);
    console.log(allUsers);
    return allUsers;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

// CREATE user baru
// CREATE user baru
export async function createUser(
  data: Omit<User, "id" | "createdAt" | "updatedAt">
) {
  try {
    const id = uuidv4().toString(); // Convert ZodUUID to string
    await db.insert(user).values({ ...data, id }); // gabungkan id ke data
  } catch (error) {
    console.error(error);
    return { error: "pembuatan user baru gagal" };
  }
}

// UPDATE user
export async function updateUser(
  data: Omit<User, "createdAt" | "updatedAt">
) {
  try {
    await db.update(user)
      .set(data)
      .where(eq(user.id, data.id));
  } catch (error) {
    console.error(error);
    return { error: "update user gagal" };
  }
}

// DELETE user
export async function deleteUser(id: string) {
  try {
    await db.delete(user).where(eq(user.id, id));
  } catch (error) {
    console.error(error);
    return { error: "hapus user gagal" };
  }
}

// SIGN IN
export const signInUser = async (email: string, password: string, name: string) => {
  try {
    await auth.api.signInEmail({
      body: { email, password }
    });
    return { success: true, message: "login berhasil" };
  } catch (error) {
    const e = error as Error;
    return { success: false, message: e.message || "login gagal" };
  }
};

// SIGN UP
export const signUpUser = async (email: string, password: string, name: string) => {
  try {
    await auth.api.signUpEmail({
      body: { email, password, name }
    });
    return { success: true, message: "sign up berhasil" };
  } catch (error) {
    const e = error as Error;
    return { success: false, message: e.message || "sign up gagal" };
  }
};
