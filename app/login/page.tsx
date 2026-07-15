"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../lib/firebase";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleGoogleLogin = async () => {
  try {
    const result = await signInWithPopup(auth, provider);

    const user = result.user;

    localStorage.setItem(
      "user",
      JSON.stringify({
        name: user.displayName,
        email: user.email,
      })
    );

    localStorage.setItem("loggedIn", "true");

    router.push("/dashboard");
  } catch (error) {
    console.error(error);
    alert("Google login failed.");
  }
};

const handleLogin = (e: React.FormEvent) => {
  e.preventDefault();
    setError("");
    setSuccess("");

    const user = localStorage.getItem("user");

    if (!user) {
      setError("No account found. Please register first.");
      return;
    }

    const savedUser = JSON.parse(user);

    if (email === savedUser.email && password === savedUser.password) {
      localStorage.setItem("loggedIn", "true");
      setSuccess("You have successfully logged in!");
      
      setTimeout(() => {
        router.push("/dashboard");
      }, 1000);
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <main className="relative flex flex-col items-center justify-center min-h-[90vh] px-6 py-10 overflow-hidden bg-[#0D3A5C]">
      <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-[#7BA832]/10 rounded-full mix-blend-screen filter blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-[#F7A8C1]/10 rounded-full mix-blend-screen filter blur-[130px] pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-md px-8 py-10 rounded-3xl bg-white/5 backdrop-blur-md border border-[#F7A8C1]/15 shadow-2xl">
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-[#FFD6E3] tracking-tight">
            Welcome <span className="text-[#F7A8C1]">Back</span>
          </h1>
          <p className="text-[#FFD6E3]/60 text-sm mt-2">
            Sign in to your account and continue learning!
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm text-center font-medium animate-shake">
            ⚠️ {error}
          </div>
        )}

        {success && (
          <div className="mb-4 p-3 rounded-xl bg-[#7BA832]/20 border border-[#7BA832]/30 text-[#C8D24A] text-sm text-center font-medium">
            🎉 {success}
          </div>
        )}

        {/* Forma */}
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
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

          <button
            type="submit"
            className="w-full bg-[#C8D24A] text-[#0D3A5C] font-extrabold text-base py-3.5 rounded-xl shadow-lg hover:shadow-[#C8D24A]/25 hover:bg-[#FFD6E3] transition-all duration-300 transform active:scale-95 mt-2"
          >
            Login
          </button>

          <button
  type="button"
  onClick={handleGoogleLogin}
  className="group flex items-center justify-center gap-3 w-full mt-4 bg-white/5 border border-[#F7A8C1]/15 hover:border-[#F7A8C1]/30 text-[#FFD6E3] py-3.5 rounded-xl hover:bg-white/10 transition-all duration-300 transform active:scale-95"
>  <svg
    className="w-5 h-5 transition-transform duration-300 group-hover:scale-110"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      fill="#EA4335"
    />
  </svg>
  <span className="font-semibold text-sm md:text-base">Continue with Google</span>
</button>
        </form>

        <p className="text-center text-[#FFD6E3]/60 text-sm mt-6">
          Don't have an account?{" "}
          <Link href="/register" className="text-[#F7A8C1] font-bold hover:underline transition">
            Register
          </Link>
        </p>
      </div>
    </main>
  );
}