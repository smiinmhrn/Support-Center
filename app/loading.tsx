
export default function SupportPageSkeleton() {
  return (
    <div className="min-h-screen animate-pulse bg-slate-50">

      {/* Header */}
      <header className="flex h-18 items-center justify-between border-b border-slate-200 bg-white px-5">

        <div className="flex items-center gap-4">
          <div className="h-6 w-6 rounded bg-slate-200" />

          <div className="h-10 w-10 rounded-full bg-slate-200" />

          <div className="space-y-2">
            <div className="h-4 w-36 rounded bg-slate-200" />
            <div className="h-3 w-52 rounded bg-slate-100" />
          </div>
        </div>

        <div className="hidden h-10 w-97.5 rounded-xl bg-slate-200 md:block" />

        <div className="flex items-center gap-4">
          <div className="h-7 w-7 rounded-full bg-slate-200" />
          <div className="h-10 w-10 rounded-full bg-slate-200" />
          <div className="hidden space-y-2 sm:block">
            <div className="h-3 w-20 rounded bg-slate-200" />
            <div className="h-3 w-16 rounded bg-slate-100" />
          </div>
        </div>
      </header>

      {/* Categories */}
      <section className="flex flex-wrap gap-3 bg-white px-5 py-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="h-12 min-w-32 flex-1 rounded-xl bg-slate-200"
          />
        ))}

        <div className="h-12 w-40 rounded-xl bg-slate-200" />
      </section>

      {/* Filters */}
      <section className="mx-5 mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white">

        {/* Filter Header */}
        <div className="flex h-10 items-center justify-between bg-slate-100 px-4">
          <div className="h-4 w-20 rounded bg-slate-300" />
          <div className="h-3 w-3 rounded bg-slate-300" />
        </div>

        {/* Filter Fields */}
        <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-2">

          {/* Creation Date */}
          <div className="space-y-2">
            <div className="h-3 w-24 rounded bg-slate-200" />
            <div className="h-10 w-full rounded-lg bg-slate-100" />
          </div>

          {/* Reference */}
          <div className="space-y-2">
            <div className="h-3 w-28 rounded bg-slate-200" />
            <div className="h-10 w-full rounded-lg bg-slate-100" />
          </div>

          {/* Priority */}
          <div className="space-y-2">
            <div className="h-3 w-14 rounded bg-slate-200" />
            <div className="h-10 w-full rounded-lg bg-slate-100" />
          </div>

          {/* Type + Buttons */}
          <div className="space-y-2">
            <div className="h-3 w-12 rounded bg-slate-200" />

            <div className="flex gap-3">
              <div className="h-10 flex-1 rounded-lg bg-slate-100" />
              <div className="h-10 w-24 rounded-lg bg-slate-200" />
              <div className="h-10 w-24 rounded-lg bg-slate-100" />
            </div>
          </div>

        </div>
      </section>

      {/* Requests Section */}
      <section className="mx-5 mt-5 min-h-28 rounded-xl bg-white p-5">

        <div className="space-y-4">
          <div className="h-4 w-36 rounded bg-slate-200" />

          <div className="h-3 w-full rounded bg-slate-100" />
          <div className="h-3 w-5/6 rounded bg-slate-100" />
        </div>

      </section>

    </div>
  );
}
