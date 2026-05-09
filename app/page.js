"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const courses = [
    { title: "React for Beginners", level: "Beginner", lessons: 24 },
    { title: "Next.js Mastery", level: "Intermediate", lessons: 18 },
    { title: "Firebase CRUD App", level: "Beginner", lessons: 12 },
    { title: "Advanced JavaScript", level: "Advanced", lessons: 30 },
    { title: "Full Stack Project", level: "Advanced", lessons: 40 },
    { title: "UI/UX Basics", level: "Beginner", lessons: 10 },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 flex">

      <aside
        className={`fixed md:relative z-50 h-screen w-64 bg-white border-r border-gray-200 transform transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <div className="p-5 text-xl font-bold border-b border-gray-200">
          EduCore
        </div>

        <nav className="p-4 space-y-3 text-sm">
          <button className="w-full text-left hover:bg-gray-100 p-2 rounded">
            My Learning
          </button>
          <button className="w-full text-left hover:bg-gray-100 p-2 rounded">
            Explore Courses
          </button>
          <button className="w-full text-left hover:bg-gray-100 p-2 rounded">
            Wishlist
          </button>

          <button
            onClick={() => router.push("/quiz")}
            className="w-full text-left hover:bg-gray-100 p-2 rounded text-purple-600 font-medium"
          >
            AI Quiz Generator
          </button>

          <button
            onClick={() => router.push("/login")}
            className="w-full text-left hover:bg-gray-100 p-2 rounded text-green-600"
          >
            Login
          </button>
          <button
            onClick={() => router.push("/signup")}
            className="w-full text-left hover:bg-gray-100 p-2 rounded text-blue-600"
          >
            Signup
          </button>
        </nav>
      </aside>

      <div className="flex-1 flex flex-col">

        <header className="flex items-center justify-between p-4 border-b border-gray-200 bg-white sticky top-0 z-40">
          <button
            className="md:hidden text-gray-900"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
          <img src="/menu.png" alt="Menu" className="w-6 h-6" /> 
          </button>

          <h1 className="text-lg font-semibold">Dashboard</h1>

          <div className="flex gap-3">
            <button
              onClick={() => router.push("/login")}
              className="px-3 py-1 text-sm bg-green-600 text-white rounded hover:bg-green-700"
            >
              Login
            </button>
            <button
              onClick={() => router.push("/signup")}
              className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Signup
            </button>
          </div>
        </header>

        <main className="p-6">

          <div className="bg-gradient-to-r from-purple-600 to-blue-500 p-6 rounded-xl text-white">
            <h2 className="text-2xl font-bold">Learn anything, anytime</h2>
            <p className="text-sm mt-1 opacity-90">
              Upgrade your skills with structured courses
            </p>
          </div>

          <div className="mt-6 bg-white border border-gray-200 rounded-xl p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 shadow-sm">
            <div>
              <h2 className="text-xl font-semibold">AI Quiz Generator </h2>
              <p className="text-sm text-gray-500 mt-1">
                Generate quizzes instantly from any course description
              </p>
            </div>

            <button
              onClick={() => router.push("/quiz")}
              className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg w-full md:w-auto"
            >
              Generate Quiz
            </button>
          </div>

          <h2 className="text-xl font-semibold mt-6 mb-4">Popular Courses</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.map((course, i) => (
              <div
                key={i}
                className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition"
              >
                <h3 className="font-semibold text-lg">{course.title}</h3>

                <div className="mt-2 text-sm text-gray-500">
                  <p>Level: {course.level}</p>
                  <p>Lessons: {course.lessons}</p>
                </div>

                <button className="mt-4 w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded">
                  Start Learning
                </button>
              </div>
            ))}
          </div>

        </main>
      </div>
    </div>
  );
}