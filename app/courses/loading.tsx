export default function Loading() {
  return (
    <main className="relative flex flex-col items-center justify-center min-h-[85vh] px-6 text-center overflow-hidden bg-[#0D3A5C]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#F7A8C1]/10 rounded-full mix-blend-screen filter blur-[100px] pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#7BA832]/10 rounded-full mix-blend-screen filter blur-[130px] pointer-events-none"></div>

      <div className="relative z-10 flex flex-col items-center gap-6">
        <div className="relative flex items-center justify-center">
          <div className="w-16 h-16 rounded-full border-4 border-[#F7A8C1]/25 border-t-[#F7A8C1] animate-spin"></div>
          <div className="absolute w-6 h-6 rounded-full bg-[#C8D24A] animate-ping opacity-75"></div>
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-black text-[#FFD6E3] tracking-wider animate-pulse">
            Course<span className="text-[#C8D24A]">Space</span>
          </h1>
          <p className="text-[#FFD6E3]/60 text-sm font-medium tracking-widest uppercase">
            Download...
          </p>
        </div>
      </div>
    </main>
  );
}