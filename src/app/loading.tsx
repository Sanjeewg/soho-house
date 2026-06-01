"use client";

export default function Loading() {
  return (
    <main className="fixed inset-0 z-[9999] flex min-h-screen items-center justify-center overflow-hidden bg-[#f8f5ef]">
      <div className="pointer-events-none absolute left-[-140px] top-[-140px] h-[380px] w-[380px] rounded-full bg-white blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-160px] right-[-140px] h-[460px] w-[460px] rounded-full bg-primary/20 blur-3xl" />

      <div className="relative flex flex-col items-center text-center">
        <div className="relative mb-8 flex h-36 w-36 items-center justify-center rounded-[2.2rem] bg-white shadow-[0_35px_90px_rgba(20,16,12,0.14)] ring-1 ring-black/5">
          <div className="absolute inset-4 rounded-[1.7rem] border border-primary/20" />

          <div className="absolute h-24 w-24 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />

          <div className="relative z-10">
            <p className="font-heading text-2xl font-black leading-none tracking-[0.18em] text-dark">
              SOHO
            </p>

            <p className="ml-7 mt-1 font-heading text-xl font-black leading-none tracking-[0.16em] text-primary">
              HOUSE
            </p>
          </div>
        </div>

        <h1 className="font-heading text-4xl font-bold tracking-tight text-dark sm:text-5xl">
          Soho House
        </h1>

        <p className="mt-3 text-xs font-black uppercase tracking-[0.35em] text-primary">
          Premium Home Appliances
        </p>

        <div className="mt-8 flex items-center gap-2">
          <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-primary [animation-delay:-0.3s]" />
          <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-primary [animation-delay:-0.15s]" />
          <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-primary" />
        </div>

        <p className="mt-5 text-sm font-medium text-muted">
          Preparing your premium shopping experience...
        </p>
      </div>
    </main>
  );
}