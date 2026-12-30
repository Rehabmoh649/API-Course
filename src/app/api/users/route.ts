import { users, type User } from '../../../../lib/users';

export async function GET() {
    return Response.json(users);
}

export async function POST(request: Request) {
    const body = await request.json();

    if (!body.name) {
        return Response.json(
            { error: "name is required" },
            { status: 400 }
        );
    }

    const user: User = { id: crypto.randomUUID(), name: body.name };
    users.push(user);
    return Response.json(user, { status: 201 });
}