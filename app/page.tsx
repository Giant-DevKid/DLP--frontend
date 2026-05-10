"use client";

import Link from "next/link";
import { GraduationCap, Users, BookOpen } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-linear-to-b from-blue-50 via-white to-white">
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 py-16 lg:flex-row lg:gap-16">
        {/* Left Content */}
        <div className="max-w-2xl text-center lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-medium text-blue-600 shadow-sm">
            <GraduationCap className="h-4 w-4" />
            DLP Africa School Platform
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Welcome to DLP Africa School Portal
          </h1>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            A simple and modern platform designed for students and teachers to
            manage learning, communication, and school activities with ease.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
            <Link
              href="/register"
              className="rounded-xl bg-blue-600 px-8 py-4 text-base font-semibold text-white shadow-md transition-all duration-200 hover:bg-blue-700 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-200"
            >
              Get Started
            </Link>

            <div className="text-sm text-gray-500">
              Quick and easy registration for everyone
            </div>
          </div>
        </div>

        {/* Right Illustration / Feature Cards */}
        <div className="mt-16 grid w-full max-w-lg gap-5 sm:grid-cols-2 lg:mt-0">
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
              <Users className="h-6 w-6" />
            </div>

            <h3 className="text-lg font-semibold text-gray-900">
              Student Access
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              Students can easily register and access school resources from one
              simple platform.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
              <BookOpen className="h-6 w-6" />
            </div>

            <h3 className="text-lg font-semibold text-gray-900">
              Teacher Portal
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              Teachers can manage classes, communicate with students, and stay
              organized efficiently.
            </p>
          </div>

          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:col-span-2">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-600">
                <GraduationCap className="h-7 w-7" />
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Simple, Fast & Responsive
                </h3>

                <p className="mt-1 text-sm leading-6 text-gray-600">
                  Built with a clean modern interface that works smoothly across
                  desktop, tablet, and mobile devices.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}