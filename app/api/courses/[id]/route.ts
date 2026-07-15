import courses from "@/data/courses";
import { notFound } from "next/navigation";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    
    const { id } = await params;
    const course = courses.find((course) => course.id === Number(id));
    
    if (!course) {
        notFound();
    }
    
    return Response.json(course);
}