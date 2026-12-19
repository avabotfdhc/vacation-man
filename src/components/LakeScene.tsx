/**
 * Decorative lake-and-pines illustration in the "Lake & sunshine" palette: summer sun, turquoise
 * shallows, Lake Michigan blue, pine silhouettes and two A-frame cabins.
 */
export function LakeScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className={className}>
      <circle cx="300" cy="78" r="30" fill="var(--gold)" />
      <path d="M0 150 Q100 130 200 148 T400 142 V210 H0Z" fill="var(--lake-mid)" opacity="0.7" />
      <path d="M0 186 Q120 168 220 182 T400 176 V300 H0Z" fill="var(--lake)" opacity="0.85" />
      <g fill="var(--timber)">
        <path d="M30 196 L58 118 L86 196Z" />
        <path d="M318 192 L346 108 L374 192Z" />
        <path d="M60 206 L80 148 L100 206Z" />
        <path d="M-10 200 L12 150 L34 200Z" />
      </g>
      <path d="M120 188 L170 108 L220 188Z" fill="#8a5a2b" />
      <path d="M132 188 L170 126 L208 188Z" fill="#b5793c" />
      <path d="M162 150 L170 136 L178 150Z" fill="var(--gold)" />
      <path d="M210 192 L250 128 L290 192Z" fill="#8a5a2b" />
      <path d="M220 192 L250 142 L280 192Z" fill="#b5793c" />
      <path d="M243 166 L250 154 L257 166Z" fill="var(--gold)" />
    </svg>
  );
}
