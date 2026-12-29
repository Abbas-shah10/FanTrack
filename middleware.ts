import { NextResponse, type NextRequest } from "next/server";
import { auth } from "./lib/auth";

export function middleware(req: NextRequest) {
  const isLoggedIn = !!auth?.user;
  const isAuthPage = req.nextUrl.pathname.startsWith("/sign-in");

  if (isAuthPage) {
    if (isLoggedIn) {
      return NextResponse.redirect(new URL("/", req.url));
    }
    return NextResponse.next();
  }

  if (!isLoggedIn) {
    return NextResponse.redirect(new URL("/sign-in", req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
