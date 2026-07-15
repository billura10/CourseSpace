import Image from "next/image";
import Link from "next/link";

type CourseCardProps = {
  id: number;
  title: string;
  academy: string;
  description: string;
  duration: string;
  price: number;
  image: string;
};

const CourseCard = ({
  id,
  title,
  academy,
  description,
  duration,
  price,
  image,
}: CourseCardProps) => {
  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-[#0D3A5C]/40 backdrop-blur-md border border-[#F7A8C1]/15 hover:border-[#F7A8C1]/40 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#F7A8C1]/5">
      
      {/* Rasm qismi va ustidagi transition */}
      <div className="relative h-52 w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          width={400}
          height={250}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Rasm ustidan tushadigan yengil qorong'ulik granti */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D3A5C]/80 to-transparent"></div>
      </div>

      {/* Kontent qismi */}
      <div className="flex flex-col flex-grow p-5">
        {/* Kurs sarlavhasi */}
        <h2 className="text-xl font-extrabold text-[#FFD6E3] line-clamp-1 group-hover:text-[#F7A8C1] transition-colors duration-200">
          {title}
        </h2>

        {/* Akademiya nomi (Bahoriy och yashil rangda) */}
        <p className="text-[#C8D24A]/90 text-sm font-semibold mt-1">
          {academy}
        </p>

        {/* Kurs haqida qisqacha ma'lumot */}
        <p className="my-4 text-sm text-[#FFD6E3]/70 line-clamp-2 leading-relaxed">
          {description}
        </p>

        {/* Davomiyligi va Narxi */}
        <div className="mt-auto space-y-2.5">
          <p className="text-sm text-[#FFD6E3]/80">
            <span className="text-[#F7A8C1]/80 font-medium">Duration:</span> {duration}
          </p>

          <p className="text-lg font-black text-[#F7A8C1] tracking-wide">
            {price.toLocaleString()} <span className="text-xs font-semibold text-[#FFD6E3]/60">so'm</span>
          </p>

          {/* Batafsil ko'rish tugmasi */}
          <Link
            href={`/courses/${id}`}
            className="flex items-center justify-center gap-1.5 w-full mt-4 bg-[#7BA832] text-white hover:bg-[#C8D24A] hover:text-[#0D3A5C] font-bold py-3 px-4 rounded-xl shadow-md transition-all duration-300 transform active:scale-95"
          >
            <span>View Details</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
              className="w-4 h-4"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;