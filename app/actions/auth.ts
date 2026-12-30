"use server";

import bcrypt from "bcryptjs";
import { User } from "@/models/User";
import { connectDB } from "@/lib/db";
import { signIn, signOut } from "@/lib/auth";

export async function signUp(prevState: unknown, formData: FormData) {
  const username = formData.get("username")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const password = formData.get("password")?.toString().trim();

  if (!email || !password || !username) {
    return { error: "Username, Email and password  are required." };
  }
  console.log(username);
  console.log(email);
  console.log(password);

  try {
    await connectDB();

    const existingUser = await User.findOne({ $or: [{ email }, { username }] });

    if (existingUser) {
      return { error: "User already exists with this email or username" };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      username,
      email,
      password: hashedPassword,
    });

    return { success: true, message: "User created successfully" };
  } catch (error: any) {
    return {
      success: false,
      error: "Something went wrong",
      details: error.message,
    };
  }
}

export async function SignIn(prevState: unknown, formData: FormData) {
  const email = formData.get("email")?.toString().trim();
  const password = formData.get("password")?.toString().trim();

  try {
    await connectDB();

    const user = await User.findOne({ email });

    if (user) {
      const isPasswordValid = await bcrypt.compare(password, user.password);

      if (isPasswordValid) {
        await signIn("credentials", {
          email,
          password,
          redirectTo: "/",
        });
      } else {
        return { error: "Password is invalid" };
      }
    } else {
      return { error: "User does not exists" };
    }
  } catch (error: any) {
    return { error: "Internal Server error" };
  }
}

export async function signOutAction() {
  await signOut({ redirectTo: "/sign-in" });
}
