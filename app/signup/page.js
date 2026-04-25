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
    <div className="h-screen flex items-center justify-center bg-blue-300 text-white">
      <div className="p-6 bg-white text-black rounded w-80">
        <h2 className="text-xl mb-4">Signup</h2>

        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          className="mb-2 p-2 w-full text-black"
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          className="mb-2 p-2 w-full text-black"
        />

        <button onClick={handleSignup} className="bg-blue-500 p-2 w-full">
          Signup
        </button>

        <p className="text-sm mt-3 text-center">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-400 underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}