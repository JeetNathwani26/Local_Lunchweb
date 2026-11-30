import { architectPresets } from '@/data/architectPresets';

interface Props { onSelect: (prompt: string) => void }

export default function PromptPresetBar({ onSelect }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {architectPresets.map((p) => (
        <button
          key={p.label}
          onClick={() => onSelect(p.prompt)}
          className="rounded-full border border-dark-border px-4 py-1.5 text-xs text-white hover:border-brand-cyan transition-colors"
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}
