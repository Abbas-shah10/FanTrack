import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { connectDB } from "./db";
import { User } from "@/models/User";

export const { handlers, auth, signOut, signIn } = NextAuth({
  secret: process.env.AUTH_SECRET,
  session: { strategy: "jwt" },
  pages: { signIn: "/sign-in" },
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      async authorize(credentials) {
        await connectDB();
        const user = await User.findOne({
          email: String(credentials?.email).toLowerCase(),
        });
        if (!user) return null;

        const ok = await bcrypt.compare(
          String(credentials?.password),
          user.password,
        );

        if (!ok) return null;

        return {
          id: user._id.toString(),
          username: user.username,
          email: user.email,
        };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.username = (user as { username?: string }).username;
      }

      return token;
    },
    session({ session, token }) {
      session.user ??= {};
      session.user.id = token.id as string;
      session.user.name = token.username as string;
      return session;
    },
  },
});
