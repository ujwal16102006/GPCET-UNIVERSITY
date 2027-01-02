/**
 * Razor-sharp scalable vector emblem inspired by the official G Pullaiah University
 * layered wave logo mark (sky blue, green, gold, indigo, crimson).
 * Never pixelates at large decorative sizes or subtle watermark scales.
 */
export function BrandWaveEmblem({
  className = '',
  idSuffix = 'main',
}: {
  className?: string;
  idSuffix?: string;
}) {
  const clipId = `gpu-wave-clip-${idSuffix}`;
  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="120" cy="120" r="118" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect width="240" height="240" fill="#ffffff" />
        {/* Sky blue top-left wave */}
        <path
          d="M-20 40 C55 20, 115 38, 175 72 L175 110 L-20 110 Z"
          fill="#6dc3ed"
        />
        <path
          d="M-20 40 C55 20, 115 38, 175 72 L162 84 C105 52, 48 36, -20 55 Z"
          fill="#37a8c2"
        />
        {/* Fresh green right wave */}
        <path
          d="M45 96 C105 42, 180 20, 260 28 L260 110 L45 140 Z"
          fill="#add681"
        />
        <path
          d="M45 96 C105 42, 180 20, 260 28 L260 44 C184 36, 114 58, 58 106 Z"
          fill="#7ca15e"
        />
        {/* Deep green middle-left wave */}
        <path
          d="M-20 82 C45 78, 110 92, 175 128 L175 170 L-20 170 Z"
          fill="#3e8c67"
        />
        <path
          d="M-20 82 C45 78, 110 92, 175 128 L160 140 C98 106, 40 94, -20 98 Z"
          fill="#2f4d52"
        />
        {/* Gold right-mid wave */}
        <path
          d="M48 158 C108 108, 182 86, 260 92 L260 172 L48 205 Z"
          fill="#f7ca18"
        />
        <path
          d="M48 158 C108 108, 182 86, 260 92 L260 108 C186 102, 116 122, 60 168 Z"
          fill="#b49257"
        />
        {/* Slate indigo lower-left wave */}
        <path
          d="M-20 140 C48 138, 110 156, 175 190 L175 260 L-20 260 Z"
          fill="#5c71a8"
        />
        <path
          d="M-20 140 C48 138, 110 156, 175 190 L162 204 C98 172, 42 154, -20 156 Z"
          fill="#3e4b6d"
        />
        {/* Deep crimson foreground wave */}
        <path
          d="M-10 260 C55 192, 145 148, 260 142 L260 260 Z"
          fill="#b42622"
        />
        <path
          d="M-10 260 C55 192, 145 148, 260 142 L260 156 C150 162, 66 202, 6 260 Z"
          fill="#8c2d29"
        />
      </g>
    </svg>
  );
}
