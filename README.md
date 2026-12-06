# My Personal Site

Built with Next.js 16.

## Answers

1. Why do we await params in Next.js 16?
   In Next.js 15+, `params` is a Promise so that route segments can be rendered without blocking the parent. We `await params` to get the actual `slug` value before using it in the page.

2. When does loading.tsx show, and when does error.tsx show?
   `loading.tsx` shows while the route is suspending (for example, during the 2-second demo delay in the dynamic project page). `error.tsx` shows when the route throws an error, such as visiting `/projects/broken`.

3. Why must error.tsx start with "use client"?
   Error boundaries use React's `componentDidCatch`-style error handling, which only works in Client Components. The `"use client"` directive makes it a client component so it can catch errors and provide the reset/retry button.
