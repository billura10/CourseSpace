"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    const user = {
      name,
      email,
      password,
    };

    localStorage.setItem("user", JSON.stringify(user));

    router.push("/login");
  };

  return (
    <main className="relative flex flex-col items-center justify-center min-h-[90vh] px-6 py-10 overflow-hidden bg-[#0D3A5C]">
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-[#7BA832]/10 rounded-full mix-blend-screen filter blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#F7A8C1]/10 rounded-full mix-blend-screen filter blur-[130px] pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-md px-8 py-10 rounded-3xl bg-white/5 backdrop-blur-md border border-[#F7A8C1]/15 shadow-2xl">
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-[#FFD6E3] tracking-tight">
            Create an <span className="text-[#F7A8C1]">Account</span>
          </h1>
          <p className="text-[#FFD6E3]/60 text-sm mt-2">
            Join the CourseSpace community and start learning today!
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm text-center font-medium animate-shake">
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <div className="space-y-1">
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#0D3A5C]/50 border border-[#F7A8C1]/15 rounded-xl px-4 py-3.5 text-[#FFD6E3] placeholder-[#FFD6E3]/40 focus:outline-none focus:border-[#C8D24A] focus:ring-1 focus:ring-[#C8D24A] transition duration-200"
              required
            />
          </div>

          <div className="space-y-1">
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#0D3A5C]/50 border border-[#F7A8C1]/15 rounded-xl px-4 py-3.5 text-[#FFD6E3] placeholder-[#FFD6E3]/40 focus:outline-none focus:border-[#C8D24A] focus:ring-1 focus:ring-[#C8D24A] transition duration-200"
              required
            />
          </div>

          <div className="space-y-1">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#0D3A5C]/50 border border-[#F7A8C1]/15 rounded-xl px-4 py-3.5 text-[#FFD6E3] placeholder-[#FFD6E3]/40 focus:outline-none focus:border-[#C8D24A] focus:ring-1 focus:ring-[#C8D24A] transition duration-200"
              required
            />
          </div>

          <div className="space-y-1">
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full bg-[#0D3A5C]/50 border border-[#F7A8C1]/15 rounded-xl px-4 py-3.5 text-[#FFD6E3] placeholder-[#FFD6E3]/40 focus:outline-none focus:border-[#C8D24A] focus:ring-1 focus:ring-[#C8D24A] transition duration-200"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#C8D24A] text-[#0D3A5C] font-extrabold text-base py-3.5 rounded-xl shadow-lg hover:shadow-[#C8D24A]/25 hover:bg-[#FFD6E3] transition-all duration-300 transform active:scale-95 mt-2"
          >
            Register
          </button>
        </form>

        <p className="text-center text-[#FFD6E3]/60 text-sm mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-[#F7A8C1] font-bold hover:underline transition">
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}