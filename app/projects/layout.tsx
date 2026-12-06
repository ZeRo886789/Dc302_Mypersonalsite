export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="p-8">
      <h2 className="text-xl font-bold mb-4">Projects by Kent Jhuros Manatad</h2>
      {children}
    </section>
  );
}
