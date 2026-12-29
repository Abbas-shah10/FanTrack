"use server";

import bcrypt from "bcryptjs";
import { User } from "@/models/User";
import { connectDB } from "@/lib/db";
import { signIn, signOut } from "@/lib/auth";

export async function signUp(formData: FormData) {
  const username = formData.get("username") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  try {
    await connectDB();

    const existingUser = await User.findOne({ email });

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
    return { success: false, error: "Something went wrong" };
  }
}

export async function SignIn(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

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
}

export async function signOutAction() {
  await signOut({ redirectTo: "/sign-in" });
}
