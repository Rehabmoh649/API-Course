export type Task = {
    id: number;
    title: string;
    completed: boolean;
};

export const tasks: Task[] = [
    { id: 1, title: "Learn Route Handlers", completed: false },
    { id: 2, title: "Test the API", completed: true },
];