import { CharacterId } from '../types/dsa';

interface NarutoCharacterFaceProps {
  characterId: CharacterId;
  className?: string;
  showBackdrop?: boolean;
}

export default function NarutoCharacterFace({
  characterId,
  className = 'h-full w-full',
  showBackdrop = true,
}: NarutoCharacterFaceProps) {
  const renderFace = () => {
    switch (characterId) {
      case 'naruto-uzumaki':
        return (
          <>
            {/* Face */}
            <path d="M27 42 Q27 78 50 82 Q73 78 73 42 Z" fill="#f7cfa8" />
            {/* Whiskers */}
            <path d="M31 57 L40 58 M30 62 L40 62 M31 67 L40 66" stroke="#8a5a3c" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M69 57 L60 58 M70 62 L60 62 M69 67 L60 66" stroke="#8a5a3c" strokeWidth="1.8" strokeLinecap="round" />
            {/* Blue Eyes */}
            <ellipse cx="40" cy="54" rx="4.2" ry="3.2" fill="#fff" />
            <circle cx="40.5" cy="54" r="2.2" fill="#0284c7" />
            <ellipse cx="60" cy="54" rx="4.2" ry="3.2" fill="#fff" />
            <circle cx="59.5" cy="54" r="2.2" fill="#0284c7" />
            <path d="M35 49 L44 51 M65 49 L56 51" stroke="#92400e" strokeWidth="1.6" strokeLinecap="round" />
            {/* Smile */}
            <path d="M44 70 Q50 74 56 70" fill="none" stroke="#9a5c3a" strokeWidth="1.8" strokeLinecap="round" />
            {/* Headband */}
            <rect x="26" y="34" width="48" height="11" rx="3" fill="#1e293b" />
            <rect x="36" y="35.5" width="28" height="8" rx="2" fill="#cbd5e1" />
            <circle cx="50" cy="39.5" r="2.2" fill="none" stroke="#334155" strokeWidth="1.2" />
            {/* Spiky Golden Hair */}
            <path
              d="M22 44 L17 30 L28 32 L25 16 L39 24 L48 10 L56 22 L68 12 L68 27 L82 22 L76 36 L83 43 L73 42 L68 32 L50 31 L32 32 Z"
              fill="#facc15"
              stroke="#ca8a04"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </>
        );

      case 'sasuke-uchiha':
        return (
          <>
            {/* High Collar */}
            <path d="M24 72 L34 86 L66 86 L76 72 L65 68 L35 68 Z" fill="#1e1b4b" />
            {/* Face */}
            <path d="M29 40 Q29 77 50 81 Q71 77 71 40 Z" fill="#f5d5bd" />
            {/* Sharingan Crimson Eyes */}
            <ellipse cx="40" cy="54" rx="4.2" ry="2.8" fill="#fff" />
            <circle cx="40.5" cy="54" r="2.4" fill="#dc2626" />
            <circle cx="40.5" cy="54" r="0.9" fill="#09090b" />
            <ellipse cx="60" cy="54" rx="4.2" ry="2.8" fill="#fff" />
            <circle cx="59.5" cy="54" r="2.4" fill="#dc2626" />
            <circle cx="59.5" cy="54" r="0.9" fill="#09090b" />
            <path d="M35 49 L44 51 M65 49 L56 51" stroke="#09090b" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M45 70 L55 70" stroke="#8a5a44" strokeWidth="1.6" strokeLinecap="round" />
            {/* Dark Spiky Uchiha Hair */}
            <path
              d="M25 56 L16 40 L24 34 L18 18 L34 24 L44 10 L54 20 L69 11 L71 26 L84 25 L77 39 L84 48 L72 56 L68 38 L58 50 L54 36 L47 52 L42 36 L33 49 Z"
              fill="#111827"
              stroke="#312e81"
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
          </>
        );

      case 'kakashi-hatake':
        return (
          <>
            {/* Mask & Face */}
            <path d="M28 40 Q28 78 50 82 Q72 78 72 40 Z" fill="#f1cfb6" />
            <path d="M29 56 Q50 53 71 56 L70 78 Q50 84 30 78 Z" fill="#1e293b" />
            {/* Visible Right Eye + Slanted Headband over Left Eye */}
            <ellipse cx="40" cy="52" rx="4" ry="2.6" fill="#fff" />
            <circle cx="40" cy="52" r="2" fill="#0f172a" />
            <path d="M35 47 L45 48" stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" />
            {/* Slanted Headband */}
            <path d="M26 35 L74 44 L73 56 L25 46 Z" fill="#0f172a" />
            <path d="M37 38 L61 42.5 L60 51 L36 46.5 Z" fill="#cbd5e1" />
            {/* Silver Spiky Hair */}
            <path
              d="M24 44 L17 28 L30 27 L27 12 L43 20 L55 8 L63 21 L79 16 L74 32 L84 39 L72 44 L56 34 L34 36 Z"
              fill="#e2e8f0"
              stroke="#94a3b8"
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
          </>
        );

      case 'sakura-haruno':
        return (
          <>
            {/* Face */}
            <path d="M29 40 Q29 77 50 81 Q71 77 71 40 Z" fill="#fce0cc" />
            {/* Emerald Eyes */}
            <ellipse cx="40" cy="54" rx="4.2" ry="3.3" fill="#fff" />
            <circle cx="40.5" cy="54" r="2.3" fill="#10b981" />
            <ellipse cx="60" cy="54" rx="4.2" ry="3.3" fill="#fff" />
            <circle cx="59.5" cy="54" r="2.3" fill="#10b981" />
            <path d="M35 49 Q40 47 44 49 M56 49 Q60 47 65 49" fill="none" stroke="#be185d" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M45 69 Q50 72 55 69" fill="none" stroke="#b45368" strokeWidth="1.6" strokeLinecap="round" />
            {/* Byakugo Diamond */}
            <polygon points="50,41 52.5,44.5 50,48 47.5,44.5" fill="#8b5cf6" />
            {/* Red Headband */}
            <path d="M27 32 Q50 27 73 32 L73 39 Q50 35 27 39 Z" fill="#dc2626" />
            {/* Pink Sakura Hair */}
            <path
              d="M23 68 Q19 42 28 24 Q50 12 72 24 Q81 42 77 68 L69 62 Q71 40 62 34 L53 45 L49 34 L41 44 L34 34 Q28 44 31 62 Z"
              fill="#f472b6"
              stroke="#db2777"
              strokeWidth="1.1"
            />
          </>
        );

      case 'hinata-hyuga':
        return (
          <>
            {/* Face */}
            <path d="M30 40 Q30 77 50 81 Q70 77 70 40 Z" fill="#fce5d8" />
            {/* Pale Lavender Byakugan Eyes */}
            <ellipse cx="40" cy="54" rx="4.3" ry="3.4" fill="#ede9fe" stroke="#8b5cf6" strokeWidth="0.9" />
            <circle cx="40.5" cy="54" r="1.6" fill="#c4b5fd" />
            <ellipse cx="60" cy="54" rx="4.3" ry="3.4" fill="#ede9fe" stroke="#8b5cf6" strokeWidth="0.9" />
            <circle cx="59.5" cy="54" r="1.6" fill="#c4b5fd" />
            <path d="M35 49 Q40 47.5 44 49 M56 49 Q60 47.5 65 49" fill="none" stroke="#312e81" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M46 69 Q50 71.5 54 69" fill="none" stroke="#be185d" strokeWidth="1.4" strokeLinecap="round" />
            {/* Dark Indigo Hime-Cut Hair */}
            <path
              d="M24 76 Q20 40 30 22 Q50 12 70 22 Q80 40 76 76 L67 74 L67 42 L57 47 L53 35 L47 47 L42 35 L33 42 L33 74 Z"
              fill="#1e1b4b"
              stroke="#4338ca"
              strokeWidth="1.1"
            />
          </>
        );

      case 'shikamaru-nara':
        return (
          <>
            {/* Face */}
            <path d="M29 40 Q29 77 50 81 Q71 77 71 40 Z" fill="#f3cfa8" />
            {/* Calm Half-Lidded Eyes */}
            <path d="M35 53 L44 53 M56 53 L65 53" stroke="#18181b" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="40" cy="55" r="2" fill="#27272a" />
            <circle cx="60" cy="55" r="2" fill="#27272a" />
            <path d="M35 48 L44 49 M56 49 L65 48" stroke="#18181b" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M45 69 L55 68" stroke="#8a5a3c" strokeWidth="1.5" strokeLinecap="round" />
            {/* Pineapple Spiky Ponytail + Hairline */}
            <path
              d="M29 45 L28 32 Q50 26 72 32 L71 45 L66 36 L34 36 Z"
              fill="#18181b"
            />
            <path
              d="M42 29 L35 13 L48 18 L55 7 L62 19 L74 14 L63 29 Z"
              fill="#18181b"
              stroke="#6366f1"
              strokeWidth="1"
              strokeLinejoin="round"
            />
          </>
        );

      case 'itachi-uchiha':
        return (
          <>
            {/* Akatsuki Collar */}
            <path d="M22 72 L32 86 L68 86 L78 72 L67 66 L33 66 Z" fill="#09090b" stroke="#ef4444" strokeWidth="1.4" />
            {/* Face */}
            <path d="M30 40 Q30 76 50 80 Q70 76 70 40 Z" fill="#f3d2bc" />
            {/* Signature Tear-Trough Lines */}
            <path d="M39 58 L37 66 M61 58 L63 66" stroke="#7f1d1d" strokeWidth="1.4" strokeLinecap="round" />
            {/* Mangekyo Red Eyes */}
            <ellipse cx="40" cy="53" rx="4.2" ry="2.7" fill="#fff" />
            <circle cx="40.5" cy="53" r="2.4" fill="#dc2626" />
            <ellipse cx="60" cy="53" rx="4.2" ry="2.7" fill="#fff" />
            <circle cx="59.5" cy="53" r="2.4" fill="#dc2626" />
            <path d="M35 48 L44 50 M65 48 L56 50" stroke="#09090b" strokeWidth="1.7" strokeLinecap="round" />
            {/* Headband with Slashed Leaf Symbol */}
            <rect x="29" y="33" width="42" height="9" rx="2" fill="#18181b" />
            <rect x="39" y="34.5" width="22" height="6" rx="1.5" fill="#94a3b8" />
            <line x1="41" y1="37.5" x2="59" y2="37.5" stroke="#dc2626" strokeWidth="1.4" />
            {/* Long Dark Hair Framing Face */}
            <path
              d="M24 76 L26 28 Q50 15 74 28 L76 76 L67 74 L67 38 L56 44 L50 32 L44 44 L33 38 L33 74 Z"
              fill="#0f172a"
            />
          </>
        );

      case 'rock-lee':
        return (
          <>
            {/* Green Collar */}
            <path d="M27 72 L36 86 L64 86 L73 72 L64 68 L36 68 Z" fill="#15803d" />
            {/* Face */}
            <path d="M29 40 Q29 77 50 81 Q71 77 71 40 Z" fill="#f5cca4" />
            {/* Thick Iconic Eyebrows + Round Determined Eyes */}
            <path d="M33 47 Q39 44 45 48 M55 48 Q61 44 67 47" fill="none" stroke="#09090b" strokeWidth="3.8" strokeLinecap="round" />
            <circle cx="40" cy="54" r="3.8" fill="#fff" />
            <circle cx="40" cy="54" r="2.2" fill="#09090b" />
            <circle cx="60" cy="54" r="3.8" fill="#fff" />
            <circle cx="60" cy="54" r="2.2" fill="#09090b" />
            <path d="M44 69 Q50 74 56 69" fill="none" stroke="#7c2d12" strokeWidth="1.8" strokeLinecap="round" />
            {/* Glossy Bowl Cut Hair */}
            <path
              d="M25 48 Q24 16 50 16 Q76 16 75 48 L67 41 L58 43 L50 39 L42 43 L33 41 Z"
              fill="#09090b"
              stroke="#22c55e"
              strokeWidth="1"
            />
            <path d="M34 26 Q50 22 66 26" fill="none" stroke="#a3e635" strokeWidth="1.4" opacity="0.6" />
          </>
        );

      case 'gaara':
        return (
          <>
            {/* Face */}
            <path d="M29 40 Q29 77 50 81 Q71 77 71 40 Z" fill="#f8dec8" />
            {/* Dark Eye Rings & Teal Eyes */}
            <ellipse cx="40" cy="54" rx="5.5" ry="4" fill="#1f2937" />
            <ellipse cx="40" cy="54" rx="3.4" ry="2.4" fill="#fff" />
            <circle cx="40" cy="54" r="1.8" fill="#0d9488" />
            <ellipse cx="60" cy="54" rx="5.5" ry="4" fill="#1f2937" />
            <ellipse cx="60" cy="54" rx="3.4" ry="2.4" fill="#fff" />
            <circle cx="60" cy="54" r="1.8" fill="#0d9488" />
            {/* Red '愛' Mark Hint on Forehead */}
            <path d="M36 37 L42 37 M39 34 L39 42 M36 41 L42 41" stroke="#dc2626" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M45 69 L55 69" stroke="#78350f" strokeWidth="1.5" strokeLinecap="round" />
            {/* Crimson Messy Hair */}
            <path
              d="M26 48 L22 30 L32 28 L33 16 L46 23 L54 14 L63 23 L75 20 L73 33 L79 44 L70 46 L63 34 L52 40 L42 32 L32 42 Z"
              fill="#b91c1c"
              stroke="#eab308"
              strokeWidth="0.9"
            />
          </>
        );

      case 'minato-namikaze':
        return (
          <>
            {/* Face */}
            <path d="M29 40 Q29 77 50 81 Q71 77 71 40 Z" fill="#f9d5b4" />
            {/* Calm Azure Eyes */}
            <ellipse cx="40" cy="54" rx="4" ry="3" fill="#fff" />
            <circle cx="40" cy="54" r="2.1" fill="#0ea5e9" />
            <ellipse cx="60" cy="54" rx="4" ry="3" fill="#fff" />
            <circle cx="60" cy="54" r="2.1" fill="#0ea5e9" />
            <path d="M35 49 L44 50 M65 49 L56 50" stroke="#a16207" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M45 69 Q50 72 55 69" fill="none" stroke="#92400e" strokeWidth="1.5" strokeLinecap="round" />
            {/* Headband */}
            <rect x="28" y="34" width="44" height="9" rx="2.5" fill="#1e293b" />
            <rect x="39" y="35.5" width="22" height="6" rx="1.5" fill="#e2e8f0" />
            {/* Yellow Flash Spiky Hair + Side Locks */}
            <path
              d="M23 64 L23 36 L17 27 L29 27 L28 14 L42 23 L50 10 L58 23 L71 14 L70 28 L82 28 L76 38 L76 64 L69 54 L67 34 L50 32 L33 34 L30 54 Z"
              fill="#fde047"
              stroke="#ca8a04"
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
          </>
        );

      case 'jiraiya':
        return (
          <>
            {/* Face */}
            <path d="M29 41 Q29 78 50 82 Q71 78 71 41 Z" fill="#f4cdb0" />
            {/* Red Sage Markings under Eyes */}
            <path d="M38 58 L38 69 M62 58 L62 69" stroke="#dc2626" strokeWidth="2.8" strokeLinecap="round" />
            <ellipse cx="40" cy="54" rx="3.8" ry="2.8" fill="#fff" />
            <circle cx="40" cy="54" r="2" fill="#18181b" />
            <ellipse cx="60" cy="54" rx="3.8" ry="2.8" fill="#fff" />
            <circle cx="60" cy="54" r="2" fill="#18181b" />
            <path d="M44 70 Q50 74 56 70" fill="none" stroke="#7c2d12" strokeWidth="1.8" strokeLinecap="round" />
            {/* Horned Oil Headband */}
            <rect x="27" y="32" width="46" height="11" rx="2.5" fill="#b91c1c" />
            <rect x="41" y="32" width="18" height="11" rx="2" fill="#cbd5e1" />
            {/* Wild White Hair */}
            <path
              d="M20 68 L22 34 L14 23 L29 24 L31 10 L45 20 L50 7 L56 20 L70 10 L72 24 L86 23 L78 34 L80 68 L70 55 L68 35 L32 35 L30 55 Z"
              fill="#f8fafc"
              stroke="#94a3b8"
              strokeWidth="1.1"
            />
          </>
        );

      case 'tsunade':
        return (
          <>
            <path d="M29 40 Q29 77 50 81 Q71 77 71 40 Z" fill="#fce1ca" />
            <polygon points="50,38 53,43 50,48 47,43" fill="#7c3aed" />
            <ellipse cx="40" cy="54" rx="4" ry="3" fill="#fff" />
            <circle cx="40" cy="54" r="2" fill="#b45309" />
            <ellipse cx="60" cy="54" rx="4" ry="3" fill="#fff" />
            <circle cx="60" cy="54" r="2" fill="#b45309" />
            <path d="M45 69 Q50 72 55 69" fill="none" stroke="#be185d" strokeWidth="1.6" strokeLinecap="round" />
            <path
              d="M24 72 Q22 36 33 20 Q50 12 67 20 Q78 36 76 72 L68 65 L67 38 L56 44 L50 32 L44 44 L33 38 L32 65 Z"
              fill="#fde047"
              stroke="#ca8a04"
              strokeWidth="1"
            />
          </>
        );

      case 'neji-hyuga':
        return (
          <>
            <path d="M29 40 Q29 77 50 81 Q71 77 71 40 Z" fill="#f7d9c4" />
            <ellipse cx="40" cy="54" rx="4.2" ry="3" fill="#ede9fe" stroke="#8b5cf6" strokeWidth="0.9" />
            <circle cx="40" cy="54" r="1.5" fill="#c4b5fd" />
            <ellipse cx="60" cy="54" rx="4.2" ry="3" fill="#ede9fe" stroke="#8b5cf6" strokeWidth="0.9" />
            <circle cx="60" cy="54" r="1.5" fill="#c4b5fd" />
            <path d="M35 49 L44 50 M65 49 L56 50" stroke="#451a03" strokeWidth="1.5" strokeLinecap="round" />
            <rect x="28" y="34" width="44" height="9" rx="2" fill="#1e293b" />
            <rect x="39" y="35.5" width="22" height="6" rx="1.5" fill="#cbd5e1" />
            <path
              d="M24 78 Q22 36 32 20 Q50 13 68 20 Q78 36 76 78 L67 74 L67 36 L33 36 L33 74 Z"
              fill="#451a03"
            />
          </>
        );

      case 'might-guy':
        return (
          <>
            <path d="M27 72 L36 86 L64 86 L73 72 L64 68 L36 68 Z" fill="#15803d" />
            <path d="M29 40 Q29 77 50 81 Q71 77 71 40 Z" fill="#eebb94" />
            <path d="M33 47 L45 48 M55 48 L67 47" stroke="#09090b" strokeWidth="3.8" strokeLinecap="round" />
            <circle cx="40" cy="54" r="3.4" fill="#fff" />
            <circle cx="40" cy="54" r="2" fill="#09090b" />
            <circle cx="60" cy="54" r="3.4" fill="#fff" />
            <circle cx="60" cy="54" r="2" fill="#09090b" />
            {/* Iconic Bright Smile */}
            <path d="M42 68 Q50 75 58 68 Z" fill="#fff" />
            <path
              d="M25 48 Q24 16 50 16 Q76 16 75 48 L66 40 L34 40 Z"
              fill="#09090b"
              stroke="#16a34a"
              strokeWidth="1"
            />
          </>
        );

      case 'killer-bee':
        return (
          <>
            <path d="M29 40 Q29 77 50 81 Q71 77 71 40 Z" fill="#9a6443" />
            {/* Shades */}
            <rect x="33" y="49" width="15" height="9" rx="2.5" fill="#18181b" stroke="#f59e0b" strokeWidth="1" />
            <rect x="52" y="49" width="15" height="9" rx="2.5" fill="#18181b" stroke="#f59e0b" strokeWidth="1" />
            <line x1="48" y1="53" x2="52" y2="53" stroke="#f59e0b" strokeWidth="1.2" />
            <path d="M44 69 Q50 73 56 69" fill="none" stroke="#271308" strokeWidth="1.8" strokeLinecap="round" />
            {/* White Spiky Hair */}
            <path
              d="M26 46 L21 26 L34 25 L38 13 L50 22 L62 13 L66 25 L79 26 L74 46 L66 36 L34 36 Z"
              fill="#f1f5f9"
            />
          </>
        );

      case 'hashirama-senju':
        return (
          <>
            <path d="M29 40 Q29 77 50 81 Q71 77 71 40 Z" fill="#ecc4a0" />
            {/* Sage Eye Marks */}
            <circle cx="40" cy="54" r="4.5" fill="none" stroke="#b91c1c" strokeWidth="1.8" />
            <circle cx="60" cy="54" r="4.5" fill="none" stroke="#b91c1c" strokeWidth="1.8" />
            <circle cx="40" cy="54" r="2.2" fill="#facc15" />
            <circle cx="60" cy="54" r="2.2" fill="#facc15" />
            <rect x="28" y="34" width="44" height="9" rx="2" fill="#b91c1c" />
            <rect x="39" y="35.5" width="22" height="6" rx="1.5" fill="#cbd5e1" />
            <path
              d="M23 78 L25 28 Q50 14 75 28 L77 78 L67 74 L67 36 L33 36 L33 74 Z"
              fill="#3f2212"
            />
          </>
        );

      case 'pain':
        return (
          <>
            {/* Akatsuki Collar */}
            <path d="M23 72 L33 86 L67 86 L77 72 L66 67 L34 67 Z" fill="#09090b" stroke="#ef4444" strokeWidth="1.3" />
            <path d="M29 40 Q29 77 50 81 Q71 77 71 40 Z" fill="#f4d5be" />
            {/* Purple Rinnegan Eyes */}
            <circle cx="40" cy="54" r="4.2" fill="#c4b5fd" stroke="#7c3aed" strokeWidth="1.2" />
            <circle cx="40" cy="54" r="2" fill="none" stroke="#4c1d95" strokeWidth="1" />
            <circle cx="60" cy="54" r="4.2" fill="#c4b5fd" stroke="#7c3aed" strokeWidth="1.2" />
            <circle cx="60" cy="54" r="2" fill="none" stroke="#4c1d95" strokeWidth="1" />
            {/* Chakra Piercings */}
            <circle cx="46" cy="59" r="1.1" fill="#18181b" />
            <circle cx="54" cy="59" r="1.1" fill="#18181b" />
            <circle cx="46" cy="72" r="1.1" fill="#18181b" />
            <circle cx="54" cy="72" r="1.1" fill="#18181b" />
            {/* Slashed Headband */}
            <rect x="29" y="34" width="42" height="8" rx="2" fill="#1e293b" />
            <rect x="39" y="35" width="22" height="5.5" rx="1" fill="#94a3b8" />
            {/* Orange Spiky Hair */}
            <path
              d="M25 46 L18 30 L29 29 L28 15 L42 23 L50 10 L59 23 L72 15 L71 29 L82 30 L75 46 L66 35 L34 35 Z"
              fill="#f97316"
              stroke="#ea580c"
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
          </>
        );

      case 'madara-uchiha':
        return (
          <>
            {/* Crimson Samurai Armor Collar */}
            <path d="M22 72 L32 86 L68 86 L78 72 L67 66 L33 66 Z" fill="#991b1b" />
            <path d="M30 40 Q30 77 50 81 Q70 77 70 40 Z" fill="#f1cfb9" />
            {/* Eternal Mangekyo Eyes */}
            <ellipse cx="40" cy="54" rx="4.2" ry="2.7" fill="#fff" />
            <circle cx="40.5" cy="54" r="2.4" fill="#dc2626" />
            <ellipse cx="60" cy="54" rx="4.2" ry="2.7" fill="#fff" />
            <circle cx="59.5" cy="54" r="2.4" fill="#dc2626" />
            <path d="M34 48 L45 51 M66 48 L55 51" stroke="#09090b" strokeWidth="2" strokeLinecap="round" />
            {/* Wild Voluminous Black Mane */}
            <path
              d="M17 75 L15 48 L22 36 L14 21 L30 22 L33 8 L49 18 L57 7 L68 20 L83 14 L78 33 L86 46 L82 75 L69 65 L68 38 L54 49 L49 34 L42 48 L32 38 L30 65 Z"
              fill="#09090b"
              stroke="#dc2626"
              strokeWidth="1"
              strokeLinejoin="round"
            />
          </>
        );

      case 'obito-uchiha':
        return (
          <>
            {/* Black Hair */}
            <path
              d="M25 46 L18 28 L31 26 L35 12 L49 20 L61 11 L68 24 L81 26 L75 46 Z"
              fill="#0f172a"
            />
            {/* Orange Swirl Mask */}
            <ellipse cx="50" cy="54" rx="23" ry="26" fill="#ea580c" stroke="#9a3412" strokeWidth="1.8" />
            <path
              d="M60 52 C60 44,48 40,42 47 C36 54,40 65,50 66 C60 67,67 57,64 46 C60 35,44 33,35 42"
              fill="none"
              stroke="#7c2d12"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* Single Sharingan Eyehole */}
            <circle cx="59" cy="51" r="5" fill="#09090b" />
            <circle cx="59" cy="51" r="2.8" fill="#dc2626" />
            <circle cx="59" cy="51" r="1" fill="#09090b" />
          </>
        );

      case 'kurama':
      default:
        return (
          <>
            {/* Pointed Fox Ears */}
            <polygon points="22,48 16,12 42,32" fill="#ea580c" stroke="#facc15" strokeWidth="1.4" />
            <polygon points="78,48 84,12 58,32" fill="#ea580c" stroke="#facc15" strokeWidth="1.4" />
            <polygon points="24,42 20,20 37,33" fill="#7c2d12" />
            <polygon points="76,42 80,20 63,33" fill="#7c2d12" />
            {/* Fox Snout & Head */}
            <path d="M24 44 Q50 28 76 44 L68 72 L50 82 L32 72 Z" fill="#f97316" stroke="#fbbf24" strokeWidth="1.3" />
            {/* Fierce Crimson Fox Eyes */}
            <polygon points="32,50 45,54 35,58" fill="#dc2626" />
            <line x1="39" y1="52" x2="39" y2="57" stroke="#09090b" strokeWidth="1.6" />
            <polygon points="68,50 55,54 65,58" fill="#dc2626" />
            <line x1="61" y1="52" x2="61" y2="57" stroke="#09090b" strokeWidth="1.6" />
            {/* Nose & Dark Markings */}
            <polygon points="46,69 54,69 50,74" fill="#18181b" />
            <path d="M28 60 L38 64 M72 60 L62 64" stroke="#7c2d12" strokeWidth="2.2" strokeLinecap="round" />
          </>
        );
    }
  };

  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {showBackdrop && (
        <circle cx="50" cy="50" r="48" fill="#09090f" />
      )}
      {renderFace()}
    </svg>
  );
}
