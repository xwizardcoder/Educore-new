"use client";
import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSignup = async () => {
    await createUserWithEmailAndPassword(auth, email, password);
    router.push("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 to-blue-500 px-4">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 md:p-8">

        <h2 className="text-2xl font-bold text-gray-800 text-center">
          Create Account
        </h2>

        <p className="text-sm text-gray-500 text-center mt-1">
          Join EduCore and start learning
        </p>

        <div className="mt-6 space-y-4">

          <input
            type="email"
            placeholder="Enter your email"
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <input
            type="password"
            placeholder="Enter your password"
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <button
            onClick={handleSignup}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg font-medium transition"
          >
            Sign Up
          </button>

        </div>

        <p className="text-sm mt-5 text-center text-gray-600">
          Already have an account?{" "}
          <Link href="/login" className="text-purple-600 font-medium hover:underline">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}