interface LiveBadgeProps { label: string }

export default function LiveBadge({ label }: LiveBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-status-live/30 bg-status-live/10 px-3 py-1 font-mono text-xs font-semibold text-status-live">
      <span className="h-1.5 w-1.5 rounded-full bg-status-live animate-pulse" />
      {label}
    </span>
  );
}
