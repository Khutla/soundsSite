export function ComingSoonModal() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="coming-soon-title"
        className="w-full max-w-lg rounded-3xl border border-amber-400/30 bg-zinc-950/95 px-8 py-12 text-center shadow-[0_24px_100px_rgba(0,0,0,0.7)] sm:px-12 sm:py-16"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-400">
          MkhSounds
        </p>
        <div className="mx-auto mt-5 h-px w-16 bg-amber-400/70" />
        <h1
          id="coming-soon-title"
          className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl"
        >
          Coming Soon
        </h1>
      </div>
    </div>
  );
}
