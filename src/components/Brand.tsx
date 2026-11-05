type BrandProps = { compact?: boolean };

export function Brand({ compact = false }: BrandProps) {
  return (
    <span className={`brand ${compact ? 'brand--compact' : ''}`}>
      <img className="brand__logo" src="/assets/sruti-logo.png" alt="" />
      <span className="brand__name">sruti<span>.</span></span>
    </span>
  );
}
