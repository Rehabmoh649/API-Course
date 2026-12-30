import { tasks, type Task } from "../../../../lib/tasks";

// READ: GET /api/tasks
export async function GET() {
    return Response.json(tasks);
}


// CREATE: POST /api/tasks
export async function POST(request: Request) {
    const body = await request.json();

    if (typeof body.title !== "string" || !body.title.trim()) {
        return Response.json(
            { error: "Title is required" },
            { status: 400 }
        );
    }

  
    const newTask: Task = {
        id: Math.max(0, ...tasks.map((task) => task.id)) + 1,
        title: body.title.trim(),
        completed: false,
    };

    tasks.push(newTask);

    return Response.json(newTask, { status: 201 });
}