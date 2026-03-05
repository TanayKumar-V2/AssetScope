export default function DashboardLoading() {
  return (
    <div className="min-h-screen p-8 bg-zinc-950 text-zinc-50 font-sans">
      <div className="max-w-6xl mx-auto space-y-8 animate-pulse">
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-2">
            <div className="h-8 w-64 bg-zinc-900 rounded-md"></div>
            <div className="h-4 w-48 bg-zinc-900 rounded-md"></div>
          </div>
          <div className="h-10 w-32 bg-zinc-900 rounded-md"></div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-zinc-900 rounded-xl border border-zinc-800"></div>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-7 mt-8">
          <div className="col-span-4 h-[400px] bg-zinc-900 rounded-xl border border-zinc-800"></div>
          <div className="col-span-3 h-[400px] bg-zinc-900 rounded-xl border border-zinc-800"></div>
        </div>

      </div>
    </div>
  );
}