"use client";


import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import LogoutButton from "@/components/LogOutButton";
<LogoutButton />

type User = {
  name?: string;
  email?: string;
};

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const loggedIn = localStorage.getItem("loggedIn");

    if (loggedIn !== "true") {
      router.push("/login");
    } else {
      const savedUser = JSON.parse(localStorage.getItem("user") || "{}");
      setUser(savedUser);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    router.push("/login");
  };

  if (!user) {
    return (
      <main className="flex items-center justify-center min-h-[85vh] bg-[#0D3A5C]">
        <div className="w-12 h-12 rounded-full border-4 border-[#F7A8C1]/25 border-t-[#F7A8C1] animate-spin"></div>
      </main>
    );
  }

  return (
    <main className="relative flex flex-col items-center justify-center min-h-[85vh] px-6 py-10 overflow-hidden bg-[#0D3A5C]">
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-[#7BA832]/10 rounded-full mix-blend-screen filter blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#F7A8C1]/10 rounded-full mix-blend-screen filter blur-[130px] pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-2xl px-8 py-10 rounded-3xl bg-white/5 backdrop-blur-md border border-[#F7A8C1]/15 shadow-2xl flex flex-col items-center text-center">
        
        <div className="w-20 h-20 rounded-full bg-[#C8D24A] text-[#0D3A5C] flex items-center justify-center text-3xl font-black shadow-lg mb-6 animate-pulse">
          {user.name ? user.name[0].toUpperCase() : "U"}
        </div>

        <h1 className="text-3xl md:text-5xl font-black text-[#FFD6E3] tracking-tight leading-tight">
          Welcome, <span className="text-[#F7A8C1]">{user.name || "Student"}</span>! 👋
        </h1>

        <p className="mt-4 text-[#FFD6E3]/70 text-base md:text-lg max-w-md leading-relaxed">
          You have successfully logged in. You can now start learning the courses of your choice.
        </p>

        <div className="w-full mt-8 p-5 rounded-2xl bg-[#0D3A5C]/60 border border-[#F7A8C1]/10 text-left space-y-3">
          <div className="flex justify-between items-center border-b border-[#F7A8C1]/10 pb-2">
            <span className="text-[#FFD6E3]/50 text-sm">Name:</span>
            <span className="text-[#FFD6E3] font-semibold">{user.name}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[#FFD6E3]/50 text-sm">Email:</span>
            <span className="text-[#F7A8C1] font-semibold">{user.email}</span>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="mt-8 inline-flex items-center gap-2 bg-[#F7A8C1] text-[#0D3A5C] font-extrabold text-sm px-6 py-3 rounded-xl shadow-lg hover:shadow-[#F7A8C1]/20 hover:bg-[#FFD6E3] transition-all duration-300 transform active:scale-95"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 24 24" 
            strokeWidth={2.5} 
            stroke="currentColor" 
            className="w-4 h-4"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
          </svg>
          <span>Log Out</span>
        </button>
      </div>
    </main>
  );
}