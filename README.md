# My Personal Site

Built with Next.js 16.

## Answers

1. Which of your files are Client Components, and why?
   - `app/projects/ProjectSearch.tsx` — it uses `useState` for the typed query and an `onChange` input event, which require a Client Component.
   - `app/projects/[slug]/favorite-button.tsx` — it uses `useState` to toggle the favorite and an `onClick` handler, which require a Client Component.

2. Why is your /projects page not a Client Component?
   - `app/projects/page.tsx` is a Server Component because it only reads data and renders JSX; it does not use any state, effects, or browser event handlers. Keeping it on the server avoids sending unnecessary client-side JavaScript.

3. How does the list get from the server page to the search box?
   - The server `ProjectsPage` imports `ProjectSearch` and passes the `projects` array as a prop (`<ProjectSearch projects={projects} />`). ProjectSearch receives plain data (not functions), filters it locally with client state, and renders the matching links.

## Previous Lab Answers

- Why await params? In Next.js 15+, `params` is a Promise; we `await` it to get the `slug` value before using it in the page.
- When does loading.tsx / error.tsx show? `loading.tsx` shows during the route's suspending delay; `error.tsx` shows when the route throws (e.g. `/projects/broken`).
- Why "use client" on error.tsx? Error boundaries only work in Client Components, so the directive enables error recovery with the reset button.
