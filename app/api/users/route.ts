const users = [

    { id: 1, name: 'Rehab ' }, { id: 2, name: 'Batool' }, { id: 3, name: 'Nada', }
]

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

    const user = { id: crypto.randomUUID(), name: body.name };
    return Response.json(user, { status: 201 });
}