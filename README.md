# React Demo App

A simple React app with a mock phone login, a searchable post list, and a detail page.

## Features
- Phone number login with validation and error messages
- Post list from [JSONPlaceholder](https://jsonplaceholder.typicode.com)
- Debounced search by title
- Post detail page with a back button
- Loading skeleton on the detail page
- Unit tests for phone validation

## Tech Stack
React, Vite, React Router, Material UI, Tailwind CSS, jose, Vitest

## Getting Started
Requires [Bun](https://bun.sh).

```bash
git clone https://github.com/HansSebastians/react-demo-app.git
cd react-demo-app
bun install
bun run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

## Scripts
| Command | Description |
|---|---|
| `bun run dev` | Start the development server |
| `bun run build` | Build for production |
| `bun run test` | Run unit tests |

## Mock Login
Phone number: `+254712345678`

## Note
The JWT is created and verified in the browser for demo purposes only. It is not secure for production.
