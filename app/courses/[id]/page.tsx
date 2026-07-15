import Image from "next/image";
import { notFound } from "next/navigation";

type Course = {
  id: number;
  title: string;
  academy: string;
  description: string;
  duration: string;
  price: number;
  image: string;
};

async function getCourse(id: string): Promise<Course> {
  const res = await fetch(`http://localhost:3000/api/courses/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    notFound();
  }

  return res.json();
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const course = await getCourse(id);

  return (
    <main className="relative min-h-screen bg-[#0D3A5C] py-16 px-6 overflow-hidden">
      {/* Orqa fondagi jozibali glow effektlar */}
      <div className="absolute top-10 left-10 w-[500px] h-[500px] bg-[#7BA832]/10 rounded-full mix-blend-screen filter blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#F7A8C1]/10 rounded-full mix-blend-screen filter blur-[150px] pointer-events-none"></div>

      <div className="relative z-10 max-w-4xl mx-auto bg-white/5 backdrop-blur-md border border-[#F7A8C1]/15 rounded-3xl p-6 md:p-10 shadow-2xl">
        
        {/* Kurs rasmi va uning ustidagi gradient qorong'ulik */}
        <div className="relative w-full h-[300px] md:h-[450px] overflow-hidden rounded-2xl border border-[#F7A8C1]/10 shadow-lg">
          <Image
            src={course.image}
            alt={course.title}
            width={800}
            height={450}
            className="w-full h-full object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D3A5C]/90 via-transparent to-transparent"></div>
        </div>

        {/* Kurs sarlavhasi */}
        <h1 className="text-3xl md:text-5xl font-black mt-8 text-[#FFD6E3] tracking-tight leading-tight">
          {course.title}
        </h1>

        {/* Akademiya nomi */}
        <div className="flex items-center gap-2 mt-3">
          <span className="text-[#C8D24A] text-xs font-bold uppercase tracking-wider bg-[#7BA832]/20 px-3 py-1 rounded-full border border-[#7BA832]/30">
            Academy
          </span>
          <p className="text-[#F7A8C1] font-semibold text-base md:text-lg">
            {course.academy}
          </p>
        </div>

        {/* Kurs tavsifi */}
        <div className="mt-8 pt-8 border-t border-[#F7A8C1]/10">
          <h3 className="text-lg font-bold text-[#FFD6E3] mb-3">Kurs haqida:</h3>
          <p className="text-[#FFD6E3]/80 text-base md:text-lg leading-relaxed max-w-3xl">
            {course.description}
          </p>
        </div>

        {/* Kurs ma'lumotlari (Davomiyligi va Narxi) */}
        <div className="mt-8 p-6 rounded-2xl bg-[#0D3A5C]/60 border border-[#7BA832]/20 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="text-[#FFD6E3]/60 text-sm font-medium">Davomiyligi</span>
            <p className="text-[#FFD6E3] text-lg font-extrabold flex items-center gap-2">
              <span>🕒</span> {course.duration}
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-[#FFD6E3]/60 text-sm font-medium">Kurs narxi</span>
            <p className="text-3xl font-black text-[#C8D24A] tracking-wide">
              {course.price.toLocaleString()} <span className="text-sm font-bold text-[#FFD6E3]/70">so'm</span>
            </p>
          </div>
        </div>

        {/* Ro'yxatdan o'tish tugmasi */}
        <div className="mt-8 flex justify-center md:justify-end">
          <button className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-[#F7A8C1] text-[#0D3A5C] hover:bg-[#C8D24A] font-black text-lg px-10 py-4 rounded-xl shadow-lg hover:shadow-[#F7A8C1]/25 transition-all duration-300 transform hover:-translate-y-1 active:scale-95">
            <span>Enroll Now</span>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth={2.5} 
              stroke="currentColor" 
              className="w-5 h-5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </button>
        </div>
      </div>
    </main>
  );
}