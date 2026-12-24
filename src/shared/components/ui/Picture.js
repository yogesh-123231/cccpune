/* Image, or a designed placeholder when there is no file yet. Size it with className.
   Pass name (and brand) for a product pack placeholder. */
export default function Picture({ src, alt = "", className = "", name, brand }) {
  if (src) return <img src={src} alt={alt} loading="lazy" decoding="async" className={`block object-contain ${className}`} />;
  return (
    <span role="img" aria-label={alt ? `${alt} (photo not available yet)` : "Photo not available yet"}
      className={`flex items-center justify-center overflow-hidden rounded-md bg-linear-to-br from-[#f8f8f8] to-[#e6eaf5] ${className}`}>
      <svg viewBox="0 0 200 200" aria-hidden="true" className="h-full max-h-[320px] w-full">
        {name ? (
          <>
            <ellipse cx="100" cy="178" rx="62" ry="7" fill="#072684" opacity=".1" />
            <path d="M58 46 Q100 8 142 46" fill="none" stroke="#9aa3bd" strokeWidth="4" />
            <path d="M46 52 H154 L145 174 Q100 184 55 174 Z" fill="#fff" stroke="#d3d8e8" />
            <rect x="42" y="42" width="116" height="14" rx="5" fill="#072684" />
            <path d="M50 92 H150 L146 146 H54 Z" fill="#072684" />
            <path d="M54 146 H146 L145 154 H55 Z" fill="#ff6600" />
            <text x="100" y="78" textAnchor="middle" fontSize="9" fontWeight="700" fill="#058283">{(brand ?? "").replaceAll("-", " ").toUpperCase()}</text>
            <foreignObject x="56" y="96" width="88" height="46">
              <div style={{ display: "flex", height: "46px", alignItems: "center", justifyContent: "center", textAlign: "center", color: "#fff", fontSize: "10px", lineHeight: "13px", fontWeight: 600, overflow: "hidden" }}>{name.split(/\s[:–]\s/)[0]}</div>
            </foreignObject>
            <text x="100" y="194" textAnchor="middle" fontSize="8" fill="#666">Photo coming soon</text>
          </>
        ) : (
          <g fill="none" stroke="#072684" strokeWidth="3" opacity=".3">
            <rect x="65" y="70" width="70" height="54" rx="6" />
            <circle cx="84" cy="88" r="6" />
            <path d="M70 120 L94 100 L108 112 L118 104 L132 118" />
          </g>
        )}
      </svg>
    </span>
  );
}
