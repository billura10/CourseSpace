import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex flex-col items-center justify-center min-h-[85vh] px-6 text-center overflow-hidden bg-[#0D3A5C]">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#F7A8C1]/10 rounded-full mix-blend-screen filter blur-[100px] pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#7BA832]/10 rounded-full mix-blend-screen filter blur-[130px] pointer-events-none animate-pulse"></div>

      <div className="relative z-10 flex flex-col items-center">
        <h1 className="text-8xl md:text-9xl font-black tracking-widest text-[#F7A8C1] drop-shadow-[0_5px_20px_rgba(247,168,193,0.3)]">
          404
        </h1>
        <h2 className="text-2xl md:text-3xl font-extrabold text-[#FFD6E3] mt-6">
          Page Not Found
        </h2>
        <p className="mt-3 text-[#FFD6E3]/70 text-base md:text-lg max-w-sm">
          The page or course you are looking for does not exist or may have been removed.
        </p>
        <Link
          href="/courses"
          className="group mt-8 inline-flex items-center gap-2 bg-[#C8D24A] text-[#0D3A5C] font-bold text-base px-6 py-3.5 rounded-xl shadow-lg hover:shadow-[#C8D24A]/20 transition-all duration-300 transform hover:-translate-y-0.5 hover:bg-[#FFD6E3]"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 24 24" 
            strokeWidth={2.5} 
            stroke="currentColor" 
            className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          <span>Back to Courses</span>
        </Link>
      </div>
      <div className="absolute bottom-16 right-1/4 text-[#F7A8C1]/20 text-3xl select-none animate-bounce">✦</div>
      <div className="absolute top-16 left-1/4 text-[#C8D24A]/10 text-4xl select-none">✦</div>
    </main>
  );
}