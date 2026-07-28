export function GoldDivider({ className = '' }: { className?: string }) {
  return (
    <div
      className={`gold-rule w-full ${className}`}
      role="separator"
      aria-hidden="true"
    />
  );
}
