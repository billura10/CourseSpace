import Link from "next/link";

export default function Home() {
  return (
    <main className="relative flex flex-col items-center justify-center min-h-[90vh] px-6 text-center overflow-hidden bg-[#0D3A5C]">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#7BA832] rounded-full mix-blend-screen filter blur-[140px] opacity-20 animate-pulse pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#F7A8C1] rounded-full mix-blend-screen filter blur-[150px] opacity-20 pointer-events-none"></div>
      <div className="relative z-10 max-w-2xl px-8 py-12 md:py-16 rounded-3xl bg-white/5 backdrop-blur-md border border-[#F7A8C1]/20 shadow-2xl flex flex-col items-center">
        
        <span className="text-[#C8D24A] text-sm font-semibold tracking-wider uppercase mb-3 bg-[#7BA832]/15 px-4 py-1.5 rounded-full border border-[#7BA832]/30">
          The Future of Learning
        </span>

        {/* Sarlavha (Petal Mist va Blossom Pink urg'usi bilan) */}
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight text-[#FFD6E3]">
          Welcome to <span className="text-[#F7A8C1] drop-shadow-[0_2px_15px_rgba(247,168,193,0.4)]">CourseSpace</span>
        </h1>

        {/* Ta'rif matni */}
        <p className="text-[#FFD6E3]/80 text-base md:text-lg max-w-lg mb-10 leading-relaxed">
          Learn programming, English, design and many other skills from the best academies. Discover a fresh start to your education.
        </p>

        {/* Harakatga chaqiruvchi tugma (Spring Bud foni, yashil yozuv bilan) */}
        <Link
          href="/courses"
          className="group relative inline-flex items-center gap-2 bg-[#C8D24A] text-[#0D3A5C] font-extrabold text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-[#C8D24A]/30 transition-all duration-300 transform hover:-translate-y-1 hover:bg-[#FFD6E3]"
        >
          <span>Browse Courses</span>
          {/* O'ngga ko'rsatkich belgisi */}
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 24 24" 
            strokeWidth={2.5} 
            stroke="currentColor" 
            className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>

      {/* Dekorativ element: Bahor ramzi bo'lgan mayda yorqinliklar */}
      <div className="absolute bottom-12 left-12 text-[#F7A8C1]/30 text-3xl select-none animate-bounce">✦</div>
      <div className="absolute top-20 right-20 text-[#C8D24A]/20 text-4xl select-none animate-ping">✦</div>
    </main>
  );
}