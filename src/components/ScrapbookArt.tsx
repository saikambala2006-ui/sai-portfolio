import type { ProjectItem } from '../data/projects';

/** Rough vertical torn-paper SVG edge joining the yellow left strip to the violet right canvas */
export function TornPaperEdge({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 900"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      {/* Subtle drop shadow cast onto the violet background */}
      <path
        d="M0,0 L30,0 C34,26 24,48 36,74 C44,92 26,118 39,144 C48,162 29,188 35,216 C41,244 50,264 31,290 C21,304 42,332 37,360 C31,390 22,408 38,434 C49,452 28,480 34,508 C40,536 47,560 30,588 C21,603 43,632 36,660 C29,688 45,716 33,742 C24,762 42,792 37,820 C31,850 40,874 32,900 L0,900 Z"
        fill="rgba(22, 8, 52, 0.34)"
        transform="translate(8, 2)"
      />
      {/* Off-white torn paper fiber fringe */}
      <path
        d="M0,0 L28,0 C32,26 22,48 34,74 C42,92 24,118 37,144 C46,162 27,188 33,216 C39,244 48,264 29,290 C19,304 40,332 35,360 C29,390 20,408 36,434 C47,452 26,480 32,508 C38,536 45,560 28,588 C19,603 41,632 34,660 C27,688 43,716 31,742 C22,762 40,792 35,820 C29,850 38,874 30,900 L0,900 Z"
        fill="#FFF7E2"
      />
      {/* Inner yellow paper edge overlapping slightly to expose fibrous cream border */}
      <path
        d="M0,0 L20,0 C24,25 14,50 25,76 C31,91 16,118 28,145 C36,163 18,190 24,218 C30,245 38,265 21,291 C12,306 31,333 26,361 C20,390 12,410 27,436 C37,453 18,481 24,509 C29,537 36,561 20,589 C12,604 32,633 25,661 C19,689 34,717 22,743 C15,763 31,793 26,821 C20,850 29,874 22,900 L0,900 Z"
        fill="#FBD249"
      />
    </svg>
  );
}

/** Rough horizontal torn-paper edge divider */
export function TornPaperHorizontal({
  topColor = '#3B2072',
  bottomColor = '#FAF5E8',
  className = '',
}: {
  topColor?: string;
  bottomColor?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 1200 44"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block w-full h-8 md:h-10 ${className}`}
      style={{ backgroundColor: topColor }}
    >
      <path
        d="M0,44 L0,22 C38,14 68,30 112,20 C156,10 194,28 242,18 C290,8 326,26 376,17 C426,8 468,28 518,18 C568,8 612,26 664,17 C716,8 764,28 814,19 C864,10 906,27 956,16 C1006,6 1048,26 1098,17 C1140,10 1172,22 1200,15 L1200,44 Z"
        fill="#FFF7E2"
      />
      <path
        d="M0,44 L0,27 C42,20 72,35 116,25 C160,15 198,33 246,24 C294,15 330,31 380,22 C430,13 472,33 522,23 C572,13 616,32 668,22 C720,13 768,33 818,24 C868,15 910,32 960,21 C1010,12 1052,31 1102,22 C1142,15 1174,27 1200,20 L1200,44 Z"
        fill={bottomColor}
      />
    </svg>
  );
}

/** Playful orange vector play button accent */
export function OrangePlayAccent({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 92 84"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Hard offset shadow */}
      <rect x="10" y="13" width="72" height="62" rx="18" fill="#1B1033" />
      {/* Body */}
      <rect
        x="7"
        y="8"
        width="72"
        height="62"
        rx="18"
        fill="#FF6B2B"
        stroke="#1B1033"
        strokeWidth="5"
      />
      {/* Top gloss */}
      <path
        d="M21 19 C32 16, 48 16, 61 18"
        stroke="#FFB084"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Cream play triangle */}
      <path
        d="M35 27 L58 39 L35 51 Z"
        fill="#FFF6DF"
        stroke="#1B1033"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Playful vector film clapperboard accent */
export function ClapperboardAccent({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 108 98"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Offset shadow */}
      <rect x="15" y="40" width="80" height="51" rx="10" fill="#1B1033" />
      {/* Hinged top clapper arm */}
      <g transform="rotate(-14 14 34)">
        <rect
          x="12"
          y="14"
          width="82"
          height="20"
          rx="5"
          fill="#FFF6DF"
          stroke="#1B1033"
          strokeWidth="4.5"
        />
        <path d="M24 14 L36 14 L27 34 L15 34 Z" fill="#1B1033" />
        <path d="M48 14 L60 14 L51 34 L39 34 Z" fill="#1B1033" />
        <path d="M72 14 L84 14 L75 34 L63 34 Z" fill="#1B1033" />
      </g>
      {/* Slate body */}
      <rect
        x="12"
        y="35"
        width="80"
        height="51"
        rx="10"
        fill="#2C1D56"
        stroke="#1B1033"
        strokeWidth="5"
      />
      {/* Top stripe */}
      <rect
        x="12"
        y="35"
        width="80"
        height="15"
        rx="4"
        fill="#FBD249"
        stroke="#1B1033"
        strokeWidth="4.5"
      />
      <path d="M26 35 L38 35 L29 50 L17 50 Z" fill="#1B1033" />
      <path d="M50 35 L62 35 L53 50 L41 50 Z" fill="#1B1033" />
      <path d="M74 35 L86 35 L77 50 L65 50 Z" fill="#1B1033" />
      {/* Chalk detail lines */}
      <line x1="25" y1="62" x2="77" y2="62" stroke="#FFF6DF" strokeWidth="4" strokeLinecap="round" />
      <line x1="25" y1="74" x2="55" y2="74" stroke="#FBD249" strokeWidth="4" strokeLinecap="round" />
      {/* Pivot rivet */}
      <circle cx="19" cy="42" r="3" fill="#FFF6DF" stroke="#1B1033" strokeWidth="2.5" />
    </svg>
  );
}

/** Playful vector code brackets < /> accent */
export function CodeBracketsAccent({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 116 66"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Sticker backing pill */}
      <rect x="9" y="12" width="101" height="48" rx="16" fill="#1B1033" />
      <rect
        x="5"
        y="6"
        width="101"
        height="48"
        rx="16"
        fill="#FBD249"
        stroke="#1B1033"
        strokeWidth="4.5"
      />
      {/* < /> bold strokes */}
      <path
        d="M36 19 L21 30 L36 41"
        stroke="#1B1033"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M61 16 L49 44"
        stroke="#FF6B2B"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d="M75 19 L90 30 L75 41"
        stroke="#1B1033"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Simple 4-point scrapbook doodle sparkle */
export function SparkStar({
  color = '#FBD249',
  className = '',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
      <path
        d="M18 3 C19.5 12, 24 16.5, 33 18 C24 19.5, 19.5 24, 18 33 C16.5 24, 12 19.5, 3 18 C12 16.5, 16.5 12, 18 3 Z"
        fill={color}
        stroke="#1B1033"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Bespoke vector illustrations for each portfolio project card (crisp, zero broken images) */
export function ProjectArtwork({
  variant,
  compact = false,
}: {
  variant: ProjectItem['artworkVariant'];
  compact?: boolean;
}) {
  const heightClass = compact ? 'h-48 sm:h-56' : 'h-full w-full';

  if (variant === 'drift-reel') {
    return (
      <div className={`relative overflow-hidden bg-[#26134F] ${heightClass}`}>
        <svg viewBox="0 0 480 280" className="w-full h-full object-cover" aria-hidden="true">
          {/* Speed lines */}
          <rect width="480" height="280" fill="#26134F" />
          <path d="M0 198 L480 120 L480 280 L0 280 Z" fill="#3B2072" />
          <path d="M0 218 L480 164" stroke="#FBD249" strokeWidth="6" strokeDasharray="34 22" />
          <line x1="28" y1="68" x2="180" y2="68" stroke="#FF6B2B" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
          <line x1="64" y1="92" x2="220" y2="92" stroke="#FFF6DF" strokeWidth="3.5" strokeLinecap="round" opacity="0.55" />
          {/* Sun / tail-light glow */}
          <circle cx="352" cy="112" r="56" fill="#FF6B2B" />
          <circle cx="352" cy="112" r="36" fill="#FBD249" />
          {/* Stylized silhouette car */}
          <path
            d="M112 184 L166 138 L292 132 L344 166 L376 172 L378 198 L108 198 Z"
            fill="#1B1033"
            stroke="#FFF6DF"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path d="M180 144 L268 140 L306 164 L164 166 Z" fill="#6743B8" />
          <rect x="348" y="175" width="24" height="9" rx="4" fill="#FF6B2B" />
          <circle cx="166" cy="198" r="24" fill="#1B1033" stroke="#FFF6DF" strokeWidth="5" />
          <circle cx="166" cy="198" r="9" fill="#FBD249" />
          <circle cx="322" cy="198" r="24" fill="#1B1033" stroke="#FFF6DF" strokeWidth="5" />
          <circle cx="322" cy="198" r="9" fill="#FBD249" />
          {/* Timeline strip overlay */}
          <rect x="28" y="232" width="424" height="24" rx="8" fill="#1B1033" />
          <rect x="34" y="238" width="110" height="12" rx="4" fill="#FF6B2B" />
          <rect x="150" y="238" width="150" height="12" rx="4" fill="#FBD249" />
          <rect x="306" y="238" width="84" height="12" rx="4" fill="#8C6DE0" />
          <rect x="216" y="226" width="4" height="36" rx="2" fill="#FFF6DF" />
        </svg>
      </div>
    );
  }

  if (variant === 'framecut-app') {
    return (
      <div className={`relative overflow-hidden bg-[#3B2072] ${heightClass}`}>
        <svg viewBox="0 0 480 280" className="w-full h-full object-cover" aria-hidden="true">
          <rect width="480" height="280" fill="#3B2072" />
          {/* Browser window card */}
          <rect x="44" y="34" width="398" height="218" rx="16" fill="#1B1033" />
          <rect x="36" y="26" width="398" height="218" rx="16" fill="#FFFDF8" stroke="#1B1033" strokeWidth="4.5" />
          {/* Window chrome */}
          <rect x="36" y="26" width="398" height="36" rx="14" fill="#FBD249" stroke="#1B1033" strokeWidth="4.5" />
          <circle cx="62" cy="44" r="6" fill="#FF6B2B" stroke="#1B1033" strokeWidth="2.5" />
          <circle cx="82" cy="44" r="6" fill="#FFF6DF" stroke="#1B1033" strokeWidth="2.5" />
          <circle cx="102" cy="44" r="6" fill="#3B2072" stroke="#1B1033" strokeWidth="2.5" />
          {/* Waveform bars */}
          {[
            26, 46, 72, 38, 60, 84, 52, 32, 68, 92, 48, 36, 74, 56, 88, 42, 64, 34, 78, 50,
          ].map((h, i) => (
            <rect
              key={i}
              x={64 + i * 17.5}
              y={136 - h / 2}
              width="10"
              height={h}
              rx="5"
              fill={i === 5 || i === 9 || i === 14 ? '#FF6B2B' : '#4E2D94'}
            />
          ))}
          {/* Beat markers */}
          <line x1="156" y1="84" x2="156" y2="196" stroke="#FF6B2B" strokeWidth="4" strokeDasharray="6 5" />
          <line x1="226" y1="84" x2="226" y2="196" stroke="#FF6B2B" strokeWidth="4" strokeDasharray="6 5" />
          <line x1="314" y1="84" x2="314" y2="196" stroke="#FF6B2B" strokeWidth="4" strokeDasharray="6 5" />
          {/* Timeline track */}
          <rect x="64" y="198" width="128" height="24" rx="7" fill="#FBD249" stroke="#1B1033" strokeWidth="3" />
          <rect x="200" y="198" width="104" height="24" rx="7" fill="#FF6B2B" stroke="#1B1033" strokeWidth="3" />
          <rect x="312" y="198" width="96" height="24" rx="7" fill="#6743B8" stroke="#1B1033" strokeWidth="3" />
        </svg>
      </div>
    );
  }

  if (variant === 'launch-trailer') {
    return (
      <div className={`relative overflow-hidden bg-[#1F133D] ${heightClass}`}>
        <svg viewBox="0 0 480 280" className="w-full h-full object-cover" aria-hidden="true">
          <rect width="480" height="280" fill="#1F133D" />
          {/* Diagonal editorial rays */}
          <polygon points="0,0 230,0 130,280 0,280" fill="#3B2072" opacity="0.65" />
          <polygon points="330,0 480,0 480,280 240,280" fill="#4E2D94" opacity="0.4" />
          {/* Tilted UI preview frame */}
          <g transform="rotate(-4 240 140)">
            <rect x="86" y="54" width="318" height="178" rx="18" fill="#140A2B" />
            <rect x="78" y="46" width="318" height="178" rx="18" fill="#FFF6DF" stroke="#1B1033" strokeWidth="5" />
            <rect x="104" y="72" width="122" height="18" rx="9" fill="#3B2072" />
            <rect x="104" y="102" width="188" height="14" rx="7" fill="#D5C8F5" />
            <rect x="104" y="126" width="150" height="14" rx="7" fill="#D5C8F5" />
            <rect x="104" y="160" width="96" height="36" rx="12" fill="#FF6B2B" stroke="#1B1033" strokeWidth="4" />
            {/* Center play circle */}
            <circle cx="326" cy="136" r="40" fill="#FBD249" stroke="#1B1033" strokeWidth="4.5" />
            <path d="M316 119 L344 136 L316 153 Z" fill="#1B1033" />
          </g>
        </svg>
      </div>
    );
  }

  if (variant === 'habittape-app') {
    return (
      <div className={`relative overflow-hidden bg-[#FBD249] ${heightClass}`}>
        <svg viewBox="0 0 480 280" className="w-full h-full object-cover" aria-hidden="true">
          <rect width="480" height="280" fill="#FBD249" />
          {/* Stacked notebook pages */}
          <g transform="rotate(4 250 140)">
            <rect x="102" y="34" width="286" height="214" rx="14" fill="#3B2072" stroke="#1B1033" strokeWidth="4.5" />
          </g>
          <g transform="rotate(-3 240 140)">
            <rect x="92" y="34" width="286" height="214" rx="14" fill="#FFFDF8" stroke="#1B1033" strokeWidth="4.5" />
            {/* Tape strip */}
            <rect x="196" y="20" width="84" height="24" rx="4" fill="#FF6B2B" opacity="0.88" stroke="#1B1033" strokeWidth="3" />
            {/* Checklist rows */}
            {[78, 120, 162, 204].map((y, idx) => (
              <g key={y}>
                <rect
                  x="124"
                  y={y - 12}
                  width="24"
                  height="24"
                  rx="7"
                  fill={idx < 3 ? '#FBD249' : '#FFF6DF'}
                  stroke="#1B1033"
                  strokeWidth="3.5"
                />
                {idx < 3 && (
                  <path
                    d={`M130 ${y} L135 ${y + 5} L143 ${y - 6}`}
                    stroke="#1B1033"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                )}
                <rect
                  x="164"
                  y={y - 7}
                  width={idx === 1 ? 156 : idx === 2 ? 172 : 132}
                  height="14"
                  rx="7"
                  fill={idx < 3 ? '#3B2072' : '#D5C8F5'}
                />
              </g>
            ))}
          </g>
        </svg>
      </div>
    );
  }

  if (variant === 'fest-aftermovie') {
    return (
      <div className={`relative overflow-hidden bg-[#28154F] ${heightClass}`}>
        <svg viewBox="0 0 480 280" className="w-full h-full object-cover" aria-hidden="true">
          <rect width="480" height="280" fill="#28154F" />
          {/* Stage spotlight cones */}
          <polygon points="120,0 40,280 200,280" fill="#FBD249" opacity="0.18" />
          <polygon points="360,0 260,280 440,280" fill="#FF6B2B" opacity="0.22" />
          {/* Film strip top & bottom */}
          <rect x="0" y="18" width="480" height="30" fill="#1B1033" />
          <rect x="0" y="232" width="480" height="30" fill="#1B1033" />
          {Array.from({ length: 12 }).map((_, i) => (
            <g key={i}>
              <rect x={14 + i * 40} y="25" width="22" height="16" rx="4" fill="#FFF6DF" />
              <rect x={14 + i * 40} y="239" width="22" height="16" rx="4" fill="#FFF6DF" />
            </g>
          ))}
          {/* Center clapper badge */}
          <circle cx="240" cy="140" r="56" fill="#FF6B2B" stroke="#1B1033" strokeWidth="5" />
          <path d="M224 114 L268 140 L224 166 Z" fill="#FFF6DF" stroke="#1B1033" strokeWidth="4.5" strokeLinejoin="round" />
          {/* Sound equalizer side arcs */}
          <path d="M150 112 A90 90 0 0 0 150 168" stroke="#FBD249" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M330 112 A90 90 0 0 1 330 168" stroke="#FBD249" strokeWidth="6" strokeLinecap="round" fill="none" />
        </svg>
      </div>
    );
  }

  // promptdeck-app
  return (
    <div className={`relative overflow-hidden bg-[#4B2C91] ${heightClass}`}>
      <svg viewBox="0 0 480 280" className="w-full h-full object-cover" aria-hidden="true">
        <rect width="480" height="280" fill="#4B2C91" />
        {/* 3 playful storyboard index cards */}
        <g transform="rotate(-7 120 145)">
          <rect x="46" y="70" width="128" height="156" rx="14" fill="#FBD249" stroke="#1B1033" strokeWidth="4.5" />
          <rect x="64" y="92" width="92" height="62" rx="8" fill="#3B2072" />
          <rect x="64" y="170" width="76" height="10" rx="5" fill="#1B1033" />
          <rect x="64" y="190" width="54" height="10" rx="5" fill="#1B1033" opacity="0.55" />
        </g>
        <g transform="rotate(3 240 135)">
          <rect x="176" y="54" width="132" height="164" rx="14" fill="#FFFDF8" stroke="#1B1033" strokeWidth="4.5" />
          <rect x="194" y="78" width="96" height="66" rx="8" fill="#FF6B2B" stroke="#1B1033" strokeWidth="3" />
          <path d="M230 96 L258 111 L230 126 Z" fill="#FFF6DF" />
          <rect x="194" y="160" width="84" height="11" rx="5.5" fill="#1B1033" />
          <rect x="194" y="182" width="60" height="10" rx="5" fill="#8C6DE0" />
        </g>
        <g transform="rotate(9 365 150)">
          <rect x="308" y="76" width="126" height="150" rx="14" fill="#EEE7FF" stroke="#1B1033" strokeWidth="4.5" />
          <rect x="326" y="98" width="90" height="58" rx="8" fill="#1B1033" />
          <text x="342" y="135" fill="#FBD249" fontFamily="monospace" fontWeight="700" fontSize="22">&lt;/&gt;</text>
          <rect x="326" y="172" width="72" height="10" rx="5" fill="#3B2072" />
          <rect x="326" y="192" width="48" height="10" rx="5" fill="#3B2072" opacity="0.5" />
        </g>
      </svg>
    </div>
  );
}
