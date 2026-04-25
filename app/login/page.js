"use client";
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    await signInWithEmailAndPassword(auth, email, password);
    router.push("/dashboard");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-blue-500 text-white">
      <div className="p-6 bg-white text-black rounded w-80">
        <h2 className="text-xl mb-4">Login</h2>

        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          className="mb-2 p-2 w-full text-black
          "
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          className="mb-2 p-2 w-full text-black"
        />

        <button onClick={handleLogin} className="bg-green-500 p-2 w-full">
          Login
        </button>

        <p className="text-sm mt-3 text-center">
          Don’t have an account?{" "}
          <Link href="/signup" className="text-blue-400 underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}