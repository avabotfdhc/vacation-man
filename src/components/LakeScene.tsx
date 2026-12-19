/**
 * Decorative "Lake Woods" backdrop: the badge's sunset-over-the-lake scene, abstracted into a flat
 * illustration for use behind page headers that have no photography of their own. Lives in Vacation
 * Man's own lake-teal/timber/gold palette (not Cabins' pine green).
 */
export function LakeScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className={className}>
      <circle cx="300" cy="78" r="30" fill="var(--gold)" opacity="0.9" />
      <path d="M0 150 Q100 130 200 148 T400 142 V210 H0Z" fill="var(--lake-mid)" opacity="0.55" />
      <path d="M0 186 Q120 168 220 182 T400 176 V300 H0Z" fill="var(--lake-deep)" opacity="0.75" />
      <g fill="var(--night)" opacity="0.85">
        <path d="M30 196 L58 118 L86 196Z" />
        <path d="M318 192 L346 108 L374 192Z" />
        <path d="M60 206 L80 148 L100 206Z" />
        <path d="M-10 200 L12 150 L34 200Z" />
      </g>
      <path d="M120 188 L170 108 L220 188Z" fill="var(--timber-deep)" />
      <path d="M132 188 L170 126 L208 188Z" fill="var(--timber)" />
      <path d="M162 150 L170 136 L178 150Z" fill="var(--gold)" />
      <path d="M210 192 L250 128 L290 192Z" fill="var(--timber-deep)" />
      <path d="M220 192 L250 142 L280 192Z" fill="var(--timber)" />
      <path d="M243 166 L250 154 L257 166Z" fill="var(--gold)" />
    </svg>
  );
}
