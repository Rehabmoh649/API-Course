import { courses, type Course } from "../../../../lib/courses";

export async function GET() {
    return Response.json(courses);
}

export async function POST(request: Request) {
    const body = await request.json();

    if (typeof body.title !== "string" || !body.title.trim()) {
        return Response.json(
            { error: "Title is required" },
            { status: 400 }
        );
    }

    const newCourse: Course = {
        id: Math.max(0, ...courses.map((c) => c.id)) + 1,
        title: body.title.trim(),
        completed: false,
    };

    courses.push(newCourse);

    return Response.json(newCourse, { status: 201 });
}