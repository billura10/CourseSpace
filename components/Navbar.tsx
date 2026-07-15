"use client";
import Link from "next/link";
import { useEffect, useState } from "react";


const Navbar = () => {
    const [loggedIn, setLoggedIn] = useState(false);
    
    useEffect(() => {
      setLoggedIn(localStorage.getItem("loggedIn") === "true");
    }, []);
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-4 bg-[#0D3A5C]/85 backdrop-blur-md border-b border-[#F7A8C1]/10 shadow-lg">
      <Link href="/" className="text-2xl font-black tracking-wider text-[#F7A8C1] hover:opacity-90 transition">
        Course<span className="text-[#C8D24A]">Space</span>
      </Link>
      
      <div className="flex items-center gap-6 md:gap-8 font-semibold">
        <Link href="/" className="text-[#FFD6E3] hover:text-[#C8D24A] transition-colors duration-200 text-sm md:text-base"> Home </Link>
        <Link href="/courses" className="text-[#FFD6E3] hover:text-[#C8D24A] transition-colors duration-200 text-sm md:text-base"> Courses </Link>      
        {loggedIn ? (
  <>
    <Link
      href="/dashboard"
      className="text-[#FFD6E3] hover:text-[#C8D24A]"
    >
      Dashboard
    </Link>

    <button
      onClick={() => {
        localStorage.removeItem("loggedIn");
        window.location.href = "/";
      }}
      className="bg-red-500 text-white px-5 py-2 rounded-xl"
    >
      Logout
    </button>
  </>
) : (
  <>
    <Link
      href="/login"
      className="text-[#FFD6E3]/80 hover:text-[#FFD6E3]"
    >
      Login
    </Link>

    <Link
      href="/register"
      className="bg-[#C8D24A] text-[#0D3A5C] px-5 py-2 rounded-xl"
    >
      Register
    </Link>
  </>
)}
      </div>
      </nav>
    );
};

export default Navbar;