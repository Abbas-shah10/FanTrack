import Link from "next/link";
import React from "react";

const Page = () => {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <div className="mx-auto grid min-h-screen max-w-7xl lg:grid-cols-2">
        <section className="flex flex-col px-6 py-8 sm:px-12 lg:px-20">
          <Link
            href="/"
            className="flex w-fit items-center gap-2.5 font-semibold tracking-tight"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path
                  d="M5 16.5 9.2 12l3.1 3 6.7-8"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M15.5 7H19v3.5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="text-lg">Fantrack</span>
          </Link>

          <div className="flex flex-1 items-center justify-center py-14">
            <div className="w-full max-w-md">
              <div className="mb-8">
                <p className="mb-3 text-sm font-semibold text-indigo-600">
                  Welcome back
                </p>
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Sign in to your account
                </h1>
                <p className="mt-3 text-slate-500">
                  Enter your details to pick up where you left off.
                </p>
              </div>

              <form className="space-y-5">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium"
                  >
                    Email address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  />
                </div>
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="password"
                      className="block text-sm font-medium"
                    >
                      Password
                    </label>
                    <a
                      href="#"
                      className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
                    >
                      Forgot password?
                    </a>
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    placeholder="Enter your password"
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <input
                    id="remember"
                    name="remember"
                    type="checkbox"
                    className="h-4 w-4 rounded border-slate-300 accent-indigo-600"
                  />
                  <label htmlFor="remember" className="text-sm text-slate-600">
                    Remember me
                  </label>
                </div>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/30"
                >
                  Sign in
                </button>
              </form>

              <div className="relative my-7">
                <div
                  className="absolute inset-0 flex items-center"
                  aria-hidden="true"
                >
                  <div className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-white px-3 text-xs font-medium uppercase tracking-wider text-slate-400">
                    Or continue with
                  </span>
                </div>
              </div>

              <button
                type="button"
                className="flex w-full items-center justify-center gap-3 rounded-lg border border-slate-300 px-4 py-3 text-sm font-medium transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-200"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.09-1.92 3.27-4.74 3.27-8.1Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.65l-3.57-2.77c-.99.66-2.25 1.06-3.71 1.06-2.86 0-5.28-1.93-6.15-4.53H2.16v2.84A11 11 0 0 0 12 23Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.85 14.11a6.6 6.6 0 0 1 0-4.22V7.05H2.16a11 11 0 0 0 0 9.9l3.69-2.84Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.36c1.62 0 3.07.56 4.21 1.66l3.16-3.16C17.45 2.09 14.97 1 12 1a11 11 0 0 0-9.84 6.05l3.69 2.84C6.72 7.29 9.14 5.36 12 5.36Z"
                  />
                </svg>
                Google
              </button>

              <p className="mt-8 text-center text-sm text-slate-500">
                Don’t have an account?{" "}
                <a
                  href="#"
                  className="font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  Create an account
                </a>
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-400">
            © 2024 Fantrack. All rights reserved.
          </p>
        </section>

        <aside className="relative hidden overflow-hidden bg-indigo-700 p-12 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full border-[1px] border-white/10" />
          <div className="absolute -right-8 -top-8 h-64 w-64 rounded-full border-[1px] border-white/10" />
          <div className="absolute -bottom-40 -left-28 h-[34rem] w-[34rem] rounded-full bg-indigo-500/30 blur-3xl" />
          <div className="relative z-10 flex justify-end">
            <span className="rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-indigo-100">
              Your fan community, in sync
            </span>
          </div>
          <div className="relative z-10 max-w-lg">
            <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-7 w-7"
                aria-hidden="true"
              >
                <path
                  d="M5 16.5 9.2 12l3.1 3 6.7-8"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M15.5 7H19v3.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h2 className="text-4xl font-bold leading-tight tracking-tight">
              Everything you love, all in one place.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-8 text-indigo-100">
              Follow the teams, creators, and moments that matter to you. Your
              next favorite update is just around the corner.
            </p>
          </div>
          <div className="relative z-10 flex items-center gap-3 text-sm text-indigo-100">
            <div className="flex -space-x-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-indigo-700 bg-rose-300 text-xs font-bold text-rose-900">
                J
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-indigo-700 bg-amber-300 text-xs font-bold text-amber-900">
                M
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-indigo-700 bg-emerald-300 text-xs font-bold text-emerald-900">
                A
              </span>
            </div>
            <span>Join fans who never miss a moment</span>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default Page;
