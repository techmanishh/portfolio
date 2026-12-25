export function PageLoader() {
  return (
    <div
      className="min-h-[70vh] flex flex-col items-center justify-center gap-4 bg-obsidian"
      role="status"
      aria-label="Loading page"
    >
      <div className="w-24 h-[1px] bg-white/10 overflow-hidden relative">
        <div
          className="absolute inset-y-0 left-0 w-1/2 bg-ember animate-pulse"
          style={{ animationDuration: '1s' }}
        />
      </div>
      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ash">
        Loading
      </span>
    </div>
  );
}
