# Course API

A small REST API built with Next.js Route Handlers and TypeScript. It manages a list of courses, with routes to list, create, read, update, and delete them.

> **Note:** Data is stored in memory in `lib/courses.ts`. Changes reset when the server restarts. This is for learning and demonstration only.

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)

## Getting Started

### Prerequisites

- Node.js (a current LTS release)
- npm

### Installation

```bash
git clone https://github.com/Rehabmoh649/API-Course
cd courseapi
npm install
```

### Run the Development Server

```bash
npm run dev
```

The API is available at [http://localhost:3000/api/courses](http://localhost:3000/api/courses).

## Endpoints

| Method | Route | Description | Success | Errors |
| --- | --- | --- | --- | --- |
| GET | `/api/courses` | List all courses | 200 | — |
| POST | `/api/courses` | Create a course | 201 | 400 if `title` is missing |
| GET | `/api/courses/:id` | Get one course | 200 | 404 if not found |
| PATCH | `/api/courses/:id` | Update `title` and/or `completed` | 200 | 400 for invalid fields, 404 if not found |
| DELETE | `/api/courses/:id` | Delete a course | 204 | 404 if not found |

### Course Object

```json
{
  "id": 1,
  "title": "Next.js Basics",
  "completed": false
}
```

### Examples

Create a course:

```bash
curl -X POST http://localhost:3000/api/courses \
  -H "Content-Type: application/json" \
  -d '{"title": "React Hooks"}'
```

Update a course:

```bash
curl -X PATCH http://localhost:3000/api/courses/2 \
  -H "Content-Type: application/json" \
  -d '{"completed": false}'
```

## Project Structure

```text
app/api/courses/route.ts        GET (list), POST (create)
app/api/courses/[id]/route.ts   GET (one), PATCH (update), DELETE
lib/courses.ts                  Course type and in-memory data
```

## Testing

The endpoints were tested manually with Thunder Client. Start the server with `npm run dev`, then send requests to the routes above.

## Contributing

1. Create a focused branch for your changes.
2. Keep commits small and use descriptive messages (e.g., `feat: add course PATCH route`).
3. Run `npm run lint` and `npm run build` before pushing.
