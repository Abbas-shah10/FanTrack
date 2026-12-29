import { NextResponse, type NextRequest } from "next/server";
import { auth } from "./lib/auth";

export function middleware(req: NextRequest) {
  const { userId } = auth();

  if (!userId) {
    return NextResponse.redirect(new URL("/sign-in", req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
