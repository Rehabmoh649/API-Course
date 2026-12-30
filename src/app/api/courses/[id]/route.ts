import { courses } from "../../../../../lib/courses";

type RouteContext = {
    params: Promise<{ id: string }>;
};


export async function GET(
    request: Request,
    { params }: RouteContext
) {
    const { id } = await params;
    const courseId = Number(id);

    const course = courses.find((c) => c.id === courseId);

    if (!course) {
        return Response.json(
            { error: "Course not found" },
            { status: 404 }
        );
    }

    return Response.json(course);
}


export async function PATCH(
    request: Request,
    { params }: RouteContext
) {
    const { id } = await params;
    const courseId = Number(id);
    const body = await request.json();

    const course = courses.find((c) => c.id === courseId);

    if (!course) {
        return Response.json(
            { error: "Course not found" },
            { status: 404 }
        );
    }

    if (
        body.title !== undefined &&
        (typeof body.title !== "string" || !body.title.trim())
    ) {
        return Response.json(
            { error: "Title must be a non-empty string" },
            { status: 400 }
        );
    }

    if (
        body.completed !== undefined &&
        typeof body.completed !== "boolean"
    ) {
        return Response.json(
            { error: "Completed must be true or false" },
            { status: 400 }
        );
    }

    if (body.title !== undefined) {
        course.title = body.title.trim();
    }

    if (body.completed !== undefined) {
        course.completed = body.completed;
    }

    return Response.json(course);
}


export async function DELETE(
    request: Request,
    { params }: RouteContext
) {
    const { id } = await params;
    const courseId = Number(id);

    const courseIndex = courses.findIndex((c) => c.id === courseId);

    if (courseIndex === -1) {
        return Response.json(
            { error: "Course not found" },
            { status: 404 }
        );
    }

    courses.splice(courseIndex, 1);

    return new Response(null, { status: 204 });
}