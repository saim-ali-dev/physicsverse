
import Link from "next/link";

const labs = [
  {
    title: "Measurement Lab",
    description: "Explore precision instruments, measurement and uncertainty.",
    icon: "📏",
    href: "/grade-11/measurement",
    tag: "START HERE",
  },
  {
    title: "Motion Lab",
    description: "Experiment with displacement, velocity and acceleration.",
    icon: "🚀",
    href: "/grade-11/motion",
    tag: "MECHANICS",
  },
  {
    title: "Waves Laboratory",
    description: "Discover oscillations, wave motion and sound.",
    icon: "〰️",
    href: "/grade-11/waves",
    tag: "WAVE PHYSICS",
  },
  {
    title: "Optics Laboratory",
    description: "Explore light, interference and diffraction.",
    icon: "🔭",
    href: "/grade-11/optics",
    tag: "LIGHT",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080D1A] text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-2xl">
            ⚛
          </div>
          <span className="text-xl font-bold tracking-tight">
            Physics<span className="text-blue-400">Verse</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          <Link href="/explore" className="hover:text-blue-400">Explore</Link>
          <Link href="/laboratory" className="hover:text-blue-400">Laboratory</Link>
          <Link href="/about" className="hover:text-blue-400">About</Link>
        </div>

        <Link
          href="/explore"
          className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-500"
        >
          Start Learning →
        </Link>
      </nav>

      <section className="relative mx-auto max-w-7xl px-6 pb-24 pt-20">
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

        <div className="relative max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-xs font-semibold tracking-wider text-blue-300">
            <span className="h-2 w-2 rounded-full bg-blue-400" />
            YOUR VIRTUAL PHYSICS LABORATORY
          </div>

          <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-7xl">
            Don't just study
            <span className="block bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              Physics.
            </span>
            Experience it.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400">
            Experiment, explore and discover the laws of the universe
            through interactive simulations and virtual laboratories.
            Physics learning, reimagined.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/explore"
              className="rounded-xl bg-blue-600 px-7 py-4 font-semibold shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-500"
            >
              Explore Grade 11 →
            </Link>
            <Link
              href="/laboratory"
              className="rounded-xl border border-slate-700 px-7 py-4 font-semibold text-slate-200 transition hover:border-blue-400"
            >
              Enter the Laboratory
            </Link>
          </div>

          <div className="mt-14 flex flex-wrap gap-10 border-t border-slate-800 pt-8">
            <div>
              <p className="text-2xl font-bold">100%</p>
              <p className="mt-1 text-sm text-slate-500">Free learning</p>
            </div>
            <div>
              <p className="text-2xl font-bold">Interactive</p>
              <p className="mt-1 text-sm text-slate-500">Virtual experiments</p>
            </div>
            <div>
              <p className="text-2xl font-bold">AKU-EB</p>
              <p className="mt-1 text-sm text-slate-500">Curriculum aligned</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
              Explore and experiment
            </p>
            <h2 className="mt-3 text-3xl font-bold">Enter the laboratories</h2>
            <p className="mt-3 text-slate-400">
              Learn physics by experimenting with its fundamental concepts.
            </p>
          </div>
          <Link href="/explore" className="text-sm text-blue-400 hover:text-blue-300">
            Explore all topics →
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {labs.map((lab) => (
            <Link
              key={lab.title}
              href={lab.href}
              className="group rounded-2xl border border-slate-800 bg-[#10182A] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:bg-[#15213A]"
            >
              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-3xl">
                {lab.icon}
              </div>
              <p className="text-xs font-semibold tracking-widest text-blue-400">
                {lab.tag}
              </p>
              <h3 className="mt-3 text-xl font-bold">{lab.title}</h3>
              <p className="mt-3 min-h-16 text-sm leading-6 text-slate-400">
                {lab.description}
              </p>
              <p className="mt-5 text-sm font-semibold text-blue-400 transition group-hover:translate-x-1">
                Explore laboratory →
              </p>
            </Link>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-800 px-6 py-8 text-center text-sm text-slate-500">
        © 2026 PhysicsVerse. Explore the universe through physics.
      </footer>
    </main>
  );
}
