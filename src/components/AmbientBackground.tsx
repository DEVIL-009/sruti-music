type AmbientBackgroundProps = {
  variant?: 'hero' | 'card';
  className?: string;
};

export function AmbientBackground({
  variant = 'hero',
  className = '',
}: AmbientBackgroundProps) {
  return (
    <div className={`ambient-background ambient-background--${variant} ${className}`} aria-hidden="true">
      <span className="ambient-background__wash" />
      <span className="ambient-background__glow ambient-background__glow--one" />
      <span className="ambient-background__glow ambient-background__glow--two" />
    </div>
  );
}
