export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-300">
          Simple project and task management
        </p>

        <h1 className="max-w-4xl text-5xl font-bold tracking-tight sm:text-6xl">
          Organise your work with TaskFlow
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          Create projects, manage tasks, track progress, and keep your work
          organised in one simple application.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <button className="rounded-lg bg-white px-6 py-3 font-semibold text-slate-950 transition hover:bg-slate-200">
            Get Started
          </button>

          <button className="rounded-lg border border-slate-700 px-6 py-3 font-semibold transition hover:bg-slate-900">
            Learn More
          </button>
        </div>
      </section>
    </main>
  );
}