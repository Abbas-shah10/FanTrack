"use client";
import { SignIn } from "@/app/actions/auth";
import Link from "next/link";
import React, { useActionState } from "react";

const Page = () => {
  const [state, formAction, isPending] = useActionState(SignIn, null);
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <div className="mx-auto  min-h-screen max-w-7xl lg:grid-cols-2">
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
              {state?.error && (
                <p className="text-sm text-red-400">{state.error}</p>
              )}

              <form className="space-y-5" action={formAction}>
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
                  {isPending ? "Signing In" : "Sign In"}
                </button>
              </form>

              <p className="mt-8 text-center text-sm text-slate-500">
                Don’t have an account?{" "}
                <Link
                  href="/sign-up"
                  className="font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  Create an account
                </Link>
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-400">
            © 2024 Fantrack. All rights reserved.
          </p>
        </section>
      </div>
    </main>
  );
};

export default Page;
