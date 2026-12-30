import { tasks } from "../../../../../lib/tasks";

type RouteContext = {
    params: Promise<{
        id: string;
    }>;
};


export async function GET(
    request: Request,
    { params }: RouteContext
) {
    const { id } = await params;
    const taskId = Number(id);

    const task = tasks.find((task) => task.id === taskId);

    if (!task) {
        return Response.json(
            { error: "Task not found" },
            { status: 404 }
        );
    }

    return Response.json(task);
}


export async function PATCH(
    request: Request,
    { params }: RouteContext
) {
    const { id } = await params;
    const taskId = Number(id);
    const body = await request.json();

    const task = tasks.find((task) => task.id === taskId);

    if (!task) {
        return Response.json(
            { error: "Task not found" },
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
        task.title = body.title.trim();
    }

    if (body.completed !== undefined) {
        task.completed = body.completed;
    }

    return Response.json(task);
}


export async function DELETE(
    request: Request,
    { params }: RouteContext
) {
    const { id } = await params;
    const taskId = Number(id);

    const taskIndex = tasks.findIndex(
        (task) => task.id === taskId
    );

    if (taskIndex === -1) {
        return Response.json(
            { error: "Task not found" },
            { status: 404 }
        );
    }
    tasks.splice(taskIndex, 1);

    return new Response(null, { status: 204 });
}