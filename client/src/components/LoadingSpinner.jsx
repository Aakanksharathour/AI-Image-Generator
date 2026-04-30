export default function LoadingSpinner({ label = "Generating…" }) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-4 py-12"
      role="status"
      aria-live="polite"
    >
      <div className="h-12 w-12 rounded-full border-4 border-violet-500/30 border-t-violet-400 animate-spin" />
      <p className="text-sm text-slate-400">{label}</p>
    </div>
  );
}
