export default function Loading() {
  return (
    <div className="min-h-screen bg-zinc-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <div className="h-9 w-80 bg-zinc-200 rounded-lg animate-pulse" />
          <div className="mt-3 h-5 w-96 bg-zinc-200/70 rounded-lg animate-pulse" />
        </div>

        <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 animate-pulse">
          {[...Array(6)].map((_, i) => (
            <li
              className="rounded-2xl bg-white shadow-sm border border-zinc-200 overflow-hidden flex flex-col justify-between"
              key={i}
            >
              <div>
                <div className="h-56 w-full bg-zinc-200" />
                <div className="p-6 space-y-3">
                  <div className="flex justify-between">
                    <div className="h-6 w-1/2 bg-zinc-200 rounded" />
                    <div className="h-6 w-16 bg-zinc-200 rounded" />
                  </div>
                  <div className="h-4 w-full bg-zinc-100 rounded" />
                  <div className="h-4 w-4/5 bg-zinc-100 rounded" />
                </div>
              </div>
              <div className="px-6 pb-6">
                <div className="h-11 w-full bg-zinc-200 rounded-xl" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
