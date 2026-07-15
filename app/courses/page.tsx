import CourseCard from "@/components/CourseCard";

type Course = {
  id: number;
  title: string;
  academy: string;
  description: string;
  duration: string;
  price: number;
  image: string;
};

async function getCourses(): Promise<Course[]> {
  const res = await fetch("http://localhost:3000/api/courses", {
    cache: "no-store",
  });

  return res.json();
}

export default async function CoursesPage() {
  const courses = await getCourses();

  return (
    <main className="relative min-h-screen bg-[#0D3A5C] py-16 px-6 overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#7BA832]/10 rounded-full mix-blend-screen filter blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#F7A8C1]/10 rounded-full mix-blend-screen filter blur-[180px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16 flex flex-col items-center">
          <span className="text-[#C8D24A] text-sm font-bold tracking-widest uppercase mb-3 bg-[#7BA832]/10 px-4 py-1.5 rounded-full border border-[#7BA832]/20"> Catalog </span>
          <h1 className="text-4xl md:text-5xl font-black text-[#FFD6E3] tracking-tight">
            Our Premium <span className="text-[#F7A8C1]">Courses</span>
          </h1>
          <p className="text-[#FFD6E3]/60 mt-3 max-w-md text-base md:text-lg">
            Choose the course that suits you and learn from professionals.
          </p>
        </div>
        {courses.length === 0 ? (
          <p className="text-center text-[#FFD6E3]/50 text-lg py-20">No courses available yet.</p>
        ) : (
          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10">
            {courses.map((course) => (
              <CourseCard key={course.id} {...course} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}