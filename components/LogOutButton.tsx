"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    router.push("/");
  };

  return (
    <button
      onClick={handleLogout}
      className="group inline-flex items-center gap-2 bg-[#F7A8C1] text-[#0D3A5C] hover:bg-[#FFD6E3] font-bold px-5 py-2.5 rounded-xl shadow-md hover:shadow-[#F7A8C1]/15 transition-all duration-300 transform active:scale-95"
    >
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        fill="none" 
        viewBox="0 0 24 24" 
        strokeWidth={2.5} 
        stroke="currentColor" 
        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
      </svg>
      <span>Logout</span>
    </button>
  );
}