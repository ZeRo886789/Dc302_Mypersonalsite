import Link from "next/link";

export default function NotFound() {
  return (
    <main className="p-8 text-center">
      <h1 className="text-2xl font-bold">Project not found</h1>
      <p className="mt-2">That project does not exist.</p>
      <Link href="/" className="mt-4 inline-block underline">
        Back to Home
      </Link>
    </main>
  );
}
