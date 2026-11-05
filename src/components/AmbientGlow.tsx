/**
 * Decorative ambient lighting layers.
 * Renders zero-size absolutely-positioned blobs that provide
 * the signature cyan/violet atmospheric glow behind sections.
 */

interface AmbientGlowProps {
  /** Where this glow appears (controls which preset configuration is used) */
  variant?: 'hero' | 'bento' | 'section';
  className?: string;
}

export function AmbientGlow({ variant = 'section', className = '' }: AmbientGlowProps) {
  return (
    <div className={`ambient-glow ambient-glow--${variant} ${className}`} aria-hidden="true">
      <span className="ambient-glow__blob ambient-glow__blob--1" />
      <span className="ambient-glow__blob ambient-glow__blob--2" />
      {variant === 'hero' && <span className="ambient-glow__blob ambient-glow__blob--3" />}
    </div>
  );
}

/** A single decorative SVG waveform bar group used as background art */
export function WaveformDecor({ bars = 28, className = '' }: { bars?: number; className?: string }) {
  const heights = [
    18, 30, 22, 40, 35, 55, 42, 60, 48, 70, 62, 54, 72, 58, 46, 38, 50, 64, 44, 32, 52, 66, 36, 24, 44, 56, 30, 20,
  ].slice(0, bars);

  return (
    <svg
      className={`waveform-decor ${className}`}
      viewBox={`0 0 ${bars * 8 - 2} 80`}
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      {heights.map((h, i) => (
        <rect
          key={i}
          x={i * 8}
          y={(80 - h) / 2}
          width={5}
          height={h}
          rx={2.5}
          fill="currentColor"
          opacity={0.3 + (h / 80) * 0.4}
        />
      ))}
    </svg>
  );
}
