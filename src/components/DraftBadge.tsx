import type { ContentStatus } from '../types/content';

interface DraftBadgeProps {
  status: ContentStatus;
  label?: string;
}

export function DraftBadge({ status, label = 'Draft — belum final' }: DraftBadgeProps) {
  if (status !== 'DRAFT') return null;

  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-amber-800"
      title="Konten ini berstatus DRAFT di Excel dan dapat disunting sebelum publikasi resmi."
    >
      <span className="h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden="true" />
      {label}
    </span>
  );
}
