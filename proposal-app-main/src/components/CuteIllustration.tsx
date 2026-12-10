import { motion } from 'motion/react';

export type IllustrationMood = 'idle' | 'pleading' | 'ecstatic' | 'gentle';

interface CuteIllustrationProps {
  mood: IllustrationMood;
  size?: 'sm' | 'md' | 'lg';
}

export function CuteIllustration({ mood, size = 'md' }: CuteIllustrationProps) {
  const sizeClass =
    size === 'sm'
      ? 'w-28 h-28'
      : size === 'lg'
        ? 'w-40 h-40 sm:w-44 sm:h-44'
        : 'w-32 h-32 sm:w-36 sm:h-36';

  const bodyAnimation =
    mood === 'ecstatic'
      ? { y: [0, -10, 0, -6, 0], rotate: [0, -3, 3, -2, 0] }
      : mood === 'pleading'
        ? { rotate: [0, -3, 3, -2, 0], y: [0, 2, 0] }
        : mood === 'gentle'
          ? { y: [0, -2, 0] }
          : { y: [0, -4, 0] };

  const bodyTransition =
    mood === 'ecstatic'
      ? { duration: 1.1, repeat: Infinity, ease: 'easeInOut' as const }
      : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' as const };

  return (
    <div className={`relative mx-auto flex items-center justify-center ${sizeClass} select-none`}>
      {/* Floating ambient mini hearts */}
      {mood === 'ecstatic' && (
        <>
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, y: 6, scale: 0.7 }}
            animate={{ opacity: [0, 1, 0], y: [-4, -26, -38], scale: [0.8, 1.15, 0.9] }}
            transition={{ duration: 1.6, repeat: Infinity, delay: 0 }}
            className="absolute -top-1 left-3 text-[#E13B67] text-lg"
          >
            ♥
          </motion.span>
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, y: 6, scale: 0.7 }}
            animate={{ opacity: [0, 1, 0], y: [-6, -28, -42], scale: [0.8, 1.2, 0.9] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: 0.45 }}
            className="absolute -top-2 right-4 text-[#FF6B93] text-xl"
          >
            ♥
          </motion.span>
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, y: 6, scale: 0.7 }}
            animate={{ opacity: [0, 1, 0], y: [0, -22, -32], scale: [0.7, 1, 0.8] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.9 }}
            className="absolute top-6 -right-1 text-[#FF8FAB] text-sm"
          >
            ✦
          </motion.span>
        </>
      )}

      <motion.svg
        viewBox="0 0 180 180"
        className="w-full h-full drop-shadow-[0_8px_16px_rgba(225,59,103,0.12)]"
        animate={bodyAnimation}
        transition={bodyTransition}
        role="img"
        aria-label={`Cute Valentine kitty looking ${mood}`}
      >
        {/* Soft blush aura behind character */}
        <circle cx="90" cy="96" r="68" fill="#FFE6ED" />

        {/* Left & Right Cat Ears */}
        <path
          d="M46 72 L36 30 Q35 24 42 27 L72 48 Z"
          fill="#FFFDFD"
          stroke="#4A2535"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path d="M47 62 L42 36 L63 50 Z" fill="#FFB3C6" />

        <path
          d="M134 72 L144 30 Q145 24 138 27 L108 48 Z"
          fill="#FFFDFD"
          stroke="#4A2535"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path d="M133 62 L138 36 L117 50 Z" fill="#FFB3C6" />

        {/* Kitty Round Head & Chubby Body */}
        <ellipse
          cx="90"
          cy="102"
          rx="52"
          ry="46"
          fill="#FFFDFD"
          stroke="#4A2535"
          strokeWidth="3.5"
        />

        {/* Rosy Cheeks */}
        <ellipse cx="56" cy="105" rx="9" ry="5.5" fill="#FFB3C6" opacity="0.8" />
        <ellipse cx="124" cy="105" rx="9" ry="5.5" fill="#FFB3C6" opacity="0.8" />

        {/* Eyes by mood */}
        {mood === 'ecstatic' ? (
          <>
            <path
              d="M60 92 Q67 83 74 92"
              fill="none"
              stroke="#4A2535"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M106 92 Q113 83 120 92"
              fill="none"
              stroke="#4A2535"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </>
        ) : mood === 'gentle' ? (
          <>
            <path
              d="M61 90 Q67 95 73 90"
              fill="none"
              stroke="#4A2535"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M107 90 Q113 95 119 90"
              fill="none"
              stroke="#4A2535"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <circle cx="67" cy="90" r={mood === 'pleading' ? 7.5 : 6} fill="#4A2535" />
            <circle cx="113" cy="90" r={mood === 'pleading' ? 7.5 : 6} fill="#4A2535" />
            <circle cx="65" cy="87.5" r="2.3" fill="#FFFFFF" />
            <circle cx="111" cy="87.5" r="2.3" fill="#FFFFFF" />
            {mood === 'pleading' && (
              <>
                <circle cx="69" cy="92.5" r="1.4" fill="#FFFFFF" />
                <circle cx="115" cy="92.5" r="1.4" fill="#FFFFFF" />
              </>
            )}
          </>
        )}

        {/* Nose & Mouth */}
        <polygon points="87,97 93,97 90,101" fill="#FF7597" />
        {mood === 'ecstatic' ? (
          <path
            d="M81 103 Q85.5 111 90 104 Q94.5 111 99 103"
            fill="#FFB3C6"
            stroke="#4A2535"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : mood === 'pleading' ? (
          <path
            d="M84 106 Q90 101 96 106"
            fill="none"
            stroke="#4A2535"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M82 103 Q86 108 90 103 Q94 108 98 103"
            fill="none"
            stroke="#4A2535"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        )}

        {/* Cute Whiskers */}
        <line x1="32" y1="95" x2="46" y2="97" stroke="#4A2535" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="31" y1="104" x2="45" y2="103" stroke="#4A2535" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="148" y1="95" x2="134" y2="97" stroke="#4A2535" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="149" y1="104" x2="135" y2="103" stroke="#4A2535" strokeWidth="2.4" strokeLinecap="round" />

        {/* Paws + Held Heart */}
        <motion.g
          animate={
            mood === 'idle' || mood === 'ecstatic'
              ? { scale: [1, 1.07, 1] }
              : { scale: 1 }
          }
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '90px 136px' }}
        >
          <path
            d="M90 151 C90 151 70 139 70 127 C70 120 77 117 83 121 C86 123 88.5 126 90 128 C91.5 126 94 123 97 121 C103 117 110 120 110 127 C110 139 90 151 90 151 Z"
            fill={mood === 'gentle' ? '#FF9EB5' : '#E13B67'}
            stroke="#4A2535"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </motion.g>

        {/* Little Paws */}
        <ellipse
          cx="69"
          cy="134"
          rx="10"
          ry="8"
          fill="#FFFDFD"
          stroke="#4A2535"
          strokeWidth="3"
        />
        <ellipse
          cx="111"
          cy="134"
          rx="10"
          ry="8"
          fill="#FFFDFD"
          stroke="#4A2535"
          strokeWidth="3"
        />
      </motion.svg>
    </div>
  );
}
