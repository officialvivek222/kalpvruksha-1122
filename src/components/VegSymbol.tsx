export default function VegSymbol({ light = false, className = 'w-4 h-4' }: { light?: boolean; className?: string }) {
  const border = light ? '#EFEBE3' : '#34502A';
  const dot = light ? '#EFEBE3' : '#34502A';
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Pure vegetarian" role="img">
      <rect x="1.5" y="1.5" width="21" height="21" rx="3" fill="none" stroke={border} strokeWidth="2.4" />
      <circle cx="12" cy="12" r="5.2" fill={dot} />
    </svg>
  );
}
