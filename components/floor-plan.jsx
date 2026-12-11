const layouts = [
  "M80 48 H315 V93 H365 V275 H265 V345 H80 Z",
  "M80 48 H220 V80 H365 V275 H265 V345 H80 Z",
  "M80 48 H315 V93 H365 V345 H245 V275 H80 Z",
];

export function FloorPlan({ variant }) {
  const path = layouts[variant] ?? layouts[0];

  return (
    <svg className="floor-plan-svg" viewBox="0 0 450 400" role="img" aria-label="Apartment floor plan with living room, kitchen, bedrooms and balcony">
      <defs>
        <pattern id="planGrid" width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M 12 0 L 0 0 0 12" fill="none" stroke="#e9e5db" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect x="28" y="24" width="394" height="350" fill="url(#planGrid)" />
      <path d={path} fill="#f3f0e8" stroke="#2d3931" strokeWidth="4" strokeLinejoin="round" />
      <path d="M80 48 V166 H186 V48 M186 166 V275 H80 M186 166 H265 V93 M265 93 V190 H365 M265 190 V275 H365 M265 275 V345 M186 275 H265" fill="none" stroke="#536055" strokeWidth="2.5" />
      <path d="M80 48 H315 V93 H365" fill="none" stroke="#bd9b69" strokeWidth="5" strokeDasharray="22 7" />
      <path d="M80 166 H124 M186 196 V238 M265 130 V167 M313 190 V230 M211 275 H241" fill="none" stroke="#fdfcf8" strokeWidth="5" />
      <g fill="#a5ad9b" opacity=".8">
        <rect x="104" y="77" width="48" height="28" rx="2" /><rect x="104" y="194" width="48" height="36" rx="2" />
        <rect x="206" y="198" width="42" height="34" rx="2" /><rect x="290" y="223" width="46" height="32" rx="2" />
        <rect x="208" y="107" width="32" height="37" rx="2" />
      </g>
      <g fill="#788272" fontFamily="Arial, sans-serif" fontSize="9" letterSpacing="1.2">
        <text x="101" y="145">LIVING / DINING</text>
        <text x="101" y="259">BEDROOM 02</text>
        <text x="204" y="256">PRIMARY SUITE</text>
        <text x="280" y="176">KITCHEN</text>
        <text x="290" y="295">BALCONY</text>
        <text x="204" y="89">BATH</text>
      </g>
      <g stroke="#c3a778" strokeWidth="1">
        <path d="M95 175 h40 M196 285 h46 M278 102 h55" />
      </g>
      <g fill="#2d3931" fontFamily="Arial, sans-serif" fontSize="8">
        <text x="102" y="187">4.8 × 4.2 m</text>
        <text x="101" y="276">3.4 × 3.2 m</text>
        <text x="205" y="270">4.0 × 3.8 m</text>
      </g>
      <path d="M390 48 V82 M384 75 L390 82 396 75" stroke="#2d3931" strokeWidth="1.3" fill="none" />
      <text x="386" y="42" fill="#2d3931" fontFamily="Arial, sans-serif" fontSize="9">N</text>
    </svg>
  );
}
