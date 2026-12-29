export type Course = {
    id: number;
    title: string;
    completed: boolean;
};

export const courses: Course[] = [
    { id: 1, title: "Next.js Basics", completed: false },
    { id: 2, title: "Route Handlers", completed: true },
    { id: 3, title: "Server Components", completed: false },
    { id: 4, title: "Forms and Server Actions", completed: false },
    { id: 5, title: "Authentication Basics", completed: false },
    { id: 6, title: "Deploying to Vercel", completed: false },
];