export default function Home() {
  return (
    <main className="p-10">
      <h1 className="text-4xl font-bold">Hi, I'm Haikal 👋</h1>
      <p className="mt-3 text-lg">
        IT Technician → Future Cloud / Web Developer
      </p>

      <div className="mt-6 space-x-4">
        <a href="/projects" className="underline">
          Projects
        </a>
        <a href="/about" className="underline">
          About
        </a>
      </div>
    </main>
  );
}
