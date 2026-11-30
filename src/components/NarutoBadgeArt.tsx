import { NarutoBadgeMeta } from '../types/dsa';

interface NarutoBadgeArtProps {
  badge: NarutoBadgeMeta;
  unlocked: boolean;
  size?: 'sm' | 'md' | 'lg';
}

function renderCharacterMotif(badgeId: string, primary: string, secondary: string) {
  switch (badgeId) {
    case 'naruto-uzumaki':
      return (
        <>
          {/* Uzumaki Spiral & Nine-Tails Whiskers */}
          <circle cx="50" cy="50" r="24" fill="none" stroke={primary} strokeWidth="2.5" strokeDasharray="8 4" />
          <path d="M50 32 C61 32,68 40,68 50 C68 60,59 67,50 67 C42 67,37 60,37 52 C37 45,42 41,49 41 C54 41,57 45,57 49 C57 53,54 55,50 55" fill="none" stroke={secondary} strokeWidth="3" strokeLinecap="round" />
          <path d="M22 47 L31 49 M21 53 L31 53 M22 59 L31 57" stroke={primary} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M78 47 L69 49 M79 53 L69 53 M78 59 L69 57" stroke={primary} strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    case 'sasuke-uchiha':
      return (
        <>
          {/* Sharingan Eye + Uchiha Crest */}
          <circle cx="50" cy="50" r="22" fill="#2a0812" stroke={secondary} strokeWidth="2.5" />
          <circle cx="50" cy="50" r="13" fill="none" stroke={secondary} strokeWidth="1.5" opacity="0.8" />
          <circle cx="50" cy="50" r="4.5" fill="#09090b" stroke={primary} strokeWidth="1.5" />
          <circle cx="50" cy="37" r="3" fill={secondary} />
          <circle cx="61" cy="56" r="3" fill={secondary} />
          <circle cx="39" cy="56" r="3" fill={secondary} />
          <path d="M26 70 Q50 82 74 70" fill="none" stroke={primary} strokeWidth="2.5" strokeLinecap="round" />
        </>
      );
    case 'sakura-haruno':
      return (
        <>
          {/* Cherry Blossom Petals + Byakugou Diamond */}
          <g fill={primary} opacity="0.88">
            <path d="M50 24 C56 34,56 42,50 47 C44 42,44 34,50 24 Z" />
            <path d="M76 50 C66 56,58 56,53 50 C58 44,66 44,76 50 Z" />
            <path d="M50 76 C44 66,44 58,50 53 C56 58,56 66,50 76 Z" />
            <path d="M24 50 C34 44,42 44,47 50 C42 56,34 56,24 50 Z" />
          </g>
          <polygon points="50,42 56,50 50,58 44,50" fill={secondary} stroke="#fff" strokeWidth="1.2" />
        </>
      );
    case 'kakashi-hatake':
      return (
        <>
          {/* Chidori Lightning Bolts & Scarred Eye */}
          <path d="M36 22 L28 45 L42 45 L32 76" fill="none" stroke={primary} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M62 24 L54 47 L68 47 L58 76" fill="none" stroke={secondary} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="50" cy="50" r="10" fill="#09090b" stroke={primary} strokeWidth="2" />
          <circle cx="50" cy="50" r="4" fill="#ef4444" />
        </>
      );
    case 'itachi-uchiha':
      return (
        <>
          {/* Mangekyo Pinwheel & Crow Wings */}
          <circle cx="50" cy="50" r="22" fill="#18060a" stroke={primary} strokeWidth="2.5" />
          <path d="M50 28 C58 38,58 45,50 50 C62 50,68 58,58 68 C52 58,46 58,50 50 C38 56,30 50,36 38 C42 42,46 44,50 28 Z" fill={primary} />
          <circle cx="50" cy="50" r="4" fill="#09090b" />
        </>
      );
    case 'rock-lee':
      return (
        <>
          {/* Eight Inner Gates Emerald Vortex */}
          <circle cx="50" cy="50" r="25" fill="none" stroke={primary} strokeWidth="2.5" strokeDasharray="10 5" />
          <path d="M32 68 Q35 34 50 24 Q65 34 68 68 Q50 58 32 68 Z" fill="none" stroke={secondary} strokeWidth="2.5" />
          <path d="M36 41 Q43 36 48 41 M52 41 Q57 36 64 41" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
        </>
      );
    case 'gaara':
      return (
        <>
          {/* Desert Sand Swirl & Gourd Silhouette */}
          <ellipse cx="50" cy="40" rx="11" ry="12" fill="none" stroke={primary} strokeWidth="2.5" />
          <ellipse cx="50" cy="60" rx="15" ry="14" fill="none" stroke={primary} strokeWidth="2.5" />
          <path d="M24 58 Q50 76 76 58" fill="none" stroke={primary} strokeWidth="2" strokeDasharray="4 4" />
          <path d="M45 36 L55 36 M50 32 L50 43 M46 43 L54 43" stroke={secondary} strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    case 'shikamaru-nara':
      return (
        <>
          {/* Shadow Tendrils & Nara Antler Crest */}
          <path d="M50 74 L50 48 M50 56 L32 42 L26 30 M50 56 L68 42 L74 30 M38 46 L36 33 M62 46 L64 33" fill="none" stroke={primary} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="50" cy="42" r="7" fill={secondary} stroke={primary} strokeWidth="2" />
        </>
      );
    case 'hinata-hyuga':
      return (
        <>
          {/* Byakugan Ring & Gentle Fist Lion Aura */}
          <circle cx="50" cy="50" r="22" fill="#18122b" stroke={primary} strokeWidth="2.2" />
          <circle cx="50" cy="50" r="14" fill="none" stroke={secondary} strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="50" cy="50" r="6" fill={secondary} opacity="0.9" />
          <path d="M26 50 L36 46 M26 54 L35 52 M74 50 L64 46 M74 54 L65 52" stroke={primary} strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case 'minato-namikaze':
      return (
        <>
          {/* Three-Pronged Flying Raijin Kunai */}
          <polygon points="50,20 62,48 50,42 38,48" fill={primary} stroke={secondary} strokeWidth="1.8" />
          <rect x="47.5" y="42" width="5" height="24" rx="2" fill={primary} />
          <circle cx="50" cy="72" r="5.5" fill="none" stroke={secondary} strokeWidth="2.4" />
          <path d="M26 36 L36 36 M64 36 L74 36" stroke={secondary} strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case 'jiraiya':
      return (
        <>
          {/* Toad Sage Scroll & Crimson Markings */}
          <rect x="30" y="34" width="40" height="32" rx="6" fill="#1f110d" stroke={primary} strokeWidth="2.5" />
          <circle cx="30" cy="50" r="5" fill={secondary} />
          <circle cx="70" cy="50" r="5" fill={secondary} />
          <path d="M44 43 L44 58 M56 43 L56 58 M41 50 L59 50" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    case 'tsunade':
      return (
        <>
          {/* Strength of a Hundred Seal + Medical Diamond */}
          <polygon points="50,24 68,50 50,76 32,50" fill="none" stroke={primary} strokeWidth="2.8" />
          <polygon points="50,36 59,50 50,64 41,50" fill={secondary} opacity="0.85" />
          <path d="M50 43 L50 57 M43 50 L57 50" stroke="#09090b" strokeWidth="2.6" strokeLinecap="round" />
        </>
      );
    case 'neji-hyuga':
      return (
        <>
          {/* Eight Trigrams 64 Palms Octagon */}
          <polygon points="50,23 69,31 77,50 69,69 50,77 31,69 23,50 31,31" fill="none" stroke={primary} strokeWidth="2.2" />
          <circle cx="50" cy="50" r="12" fill="none" stroke={secondary} strokeWidth="2" />
          <path d="M50 28 L50 72 M28 50 L72 50" stroke={primary} strokeWidth="1.4" opacity="0.7" />
        </>
      );
    case 'might-guy':
      return (
        <>
          {/* Night Guy Crimson Dragon Aura */}
          <circle cx="50" cy="50" r="24" fill="none" stroke={secondary} strokeWidth="2.5" />
          <path d="M28 64 C32 34,52 24,70 36 C60 40,56 48,66 60 C54 58,42 62,28 64 Z" fill={primary} opacity="0.85" />
          <circle cx="50" cy="48" r="5" fill={secondary} />
        </>
      );
    case 'killer-bee':
      return (
        <>
          {/* Eight-Tails Horns & Twin Blades */}
          <path d="M33 28 L67 72 M67 28 L33 72" stroke={primary} strokeWidth="3" strokeLinecap="round" />
          <path d="M28 56 Q22 40 34 32 M72 56 Q78 40 66 32" fill="none" stroke={secondary} strokeWidth="3" strokeLinecap="round" />
          <circle cx="50" cy="50" r="8" fill="#09090b" stroke={primary} strokeWidth="2" />
        </>
      );
    case 'hashirama-senju':
      return (
        <>
          {/* Wood Release Leaf & Sage Eye Markings */}
          <path d="M50 24 C66 34,70 56,50 74 C30 56,34 34,50 24 Z" fill="none" stroke={primary} strokeWidth="2.6" />
          <path d="M50 28 L50 70 M50 46 L62 39 M50 56 L38 49" stroke={secondary} strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    case 'pain':
      return (
        <>
          {/* Rinnegan Concentric Ripples */}
          <circle cx="50" cy="50" r="24" fill="#1e1033" stroke={primary} strokeWidth="2.2" />
          <circle cx="50" cy="50" r="17" fill="none" stroke={primary} strokeWidth="1.6" />
          <circle cx="50" cy="50" r="10" fill="none" stroke={primary} strokeWidth="1.6" />
          <circle cx="50" cy="50" r="4" fill={secondary} />
        </>
      );
    case 'madara-uchiha':
      return (
        <>
          {/* Eternal Mangekyo + Uchiha Gunbai */}
          <circle cx="50" cy="50" r="23" fill="#1c0509" stroke={primary} strokeWidth="2.6" />
          <circle cx="50" cy="50" r="14" fill="none" stroke={secondary} strokeWidth="2" />
          <path d="M50 27 L55 50 L50 73 L45 50 Z M27 50 L50 45 L73 50 L50 55 Z" fill={primary} opacity="0.9" />
          <circle cx="50" cy="50" r="4.5" fill="#09090b" />
        </>
      );
    case 'obito-uchiha':
      return (
        <>
          {/* Kamui Swirling Vortex Mask */}
          <circle cx="50" cy="50" r="24" fill="#160c07" stroke={primary} strokeWidth="2.5" />
          <path d="M50 50 C50 42,60 40,62 48 C64 58,52 66,42 62 C30 58,28 42,38 33 C50 23,68 28,72 44" fill="none" stroke={primary} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="56" cy="48" r="3.5" fill={secondary} />
        </>
      );
    case 'kurama':
    default:
      return (
        <>
          {/* Nine-Tails Fox Eyes & Flame Crown */}
          <path d="M26 42 L44 50 L28 56 Z M74 42 L56 50 L72 56 Z" fill={primary} />
          <path d="M36 28 Q50 18 64 28 Q74 52 50 76 Q26 52 36 28 Z" fill="none" stroke={secondary} strokeWidth="2.4" />
          <path d="M50 48 L50 64" stroke="#09090b" strokeWidth="2.6" strokeLinecap="round" />
        </>
      );
  }
}

export default function NarutoBadgeArt({
  badge,
  unlocked,
  size = 'md',
}: NarutoBadgeArtProps) {
  const dims =
    size === 'sm' ? 'h-12 w-12' : size === 'lg' ? 'h-24 w-24' : 'h-16 w-16';

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center rounded-full transition-all duration-300 ${dims} ${
        unlocked ? '' : 'grayscale brightness-50 opacity-60'
      }`}
      style={{
        boxShadow: unlocked
          ? `0 0 22px ${badge.primaryColor}45, inset 0 0 14px ${badge.secondaryColor}30`
          : 'none',
      }}
    >
      <svg
        viewBox="0 0 100 100"
        className="h-full w-full"
        aria-label={`${badge.name} emblem`}
      >
        <defs>
          <radialGradient id={`grad-${badge.id}-${size}`} cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor={badge.primaryColor} stopOpacity="0.32" />
            <stop offset="70%" stopColor="#0d0d13" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#050508" stopOpacity="1" />
          </radialGradient>
        </defs>
        <circle
          cx="50"
          cy="50"
          r="46"
          fill={`url(#grad-${badge.id}-${size})`}
          stroke={unlocked ? badge.primaryColor : '#3f3f46'}
          strokeWidth="3"
        />
        <circle
          cx="50"
          cy="50"
          r="40"
          fill="none"
          stroke={unlocked ? badge.secondaryColor : '#27272a'}
          strokeWidth="1"
          strokeDasharray="4 3"
          opacity="0.7"
        />
        {renderCharacterMotif(badge.id, badge.primaryColor, badge.secondaryColor)}
      </svg>
    </div>
  );
}
