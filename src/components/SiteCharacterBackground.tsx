import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  HIDDEN_LEAF_VILLAGE_ART,
  MAIN_SITE_HERO_ART,
  preloadLessonVisuals,
} from '../data/narutoTheme';
import { LessonCharacterTheme } from '../types/dsa';

interface SiteCharacterBackgroundProps {
  lessonTheme: LessonCharacterTheme | null;
  resetNonce?: number;
}

export default function SiteCharacterBackground({
  lessonTheme,
  resetNonce = 0,
}: SiteCharacterBackgroundProps) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const activeKey = `${lessonTheme ? lessonTheme.characterId : 'main-konoha-naruto'}-${resetNonce}`;
  const activeSrc = lessonTheme
    ? lessonTheme.backgroundImage ?? lessonTheme.backdropFallbackImage
    : MAIN_SITE_HERO_ART;

  useEffect(() => {
    setImgLoaded(false);
    setImgError(false);
  }, [activeSrc, resetNonce]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      preloadLessonVisuals();
    }, 600);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#06060b]"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={activeKey}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          {/* Cropped Character Artwork on Lesson Pages, Original Site Artwork Outside Lessons */}
          {!imgError && (
            <img
              src={activeSrc}
              alt={
                lessonTheme
                  ? `${lessonTheme.characterName} lesson background`
                  : 'Cinematic Naruto Hidden Leaf background'
              }
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              onLoad={() => setImgLoaded(true)}
              onError={() => {
                setImgError(true);
              }}
              style={{
                objectPosition: lessonTheme ? 'center right' : 'center center',
              }}
              className={`h-full w-full object-cover transition-opacity duration-500 ${
                imgLoaded ? (lessonTheme ? 'opacity-52' : 'opacity-36') : 'opacity-0'
              }`}
            />
          )}

          {/* Fallback Layer */}
          {imgError && (
            <img
              src={HIDDEN_LEAF_VILLAGE_ART}
              alt="Hidden Leaf atmospheric background"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center opacity-28"
            />
          )}

          {/* Subtle Character Ambient Accent */}
          <div
            className="absolute inset-0"
            style={{
              background: lessonTheme
                ? lessonTheme.ambientGradient
                : 'radial-gradient(circle at 75% 25%, rgba(249, 115, 22, 0.2), rgba(56, 189, 248, 0.1) 42%, rgba(239, 68, 68, 0.08) 70%, transparent)',
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Subtle Dark Overlay Keeping Text, Code, Cards & Visualizations Crisp */}
      <div
        className={`absolute inset-0 ${
          lessonTheme
            ? 'bg-gradient-to-r from-[#06060b]/90 via-[#07070d]/78 to-[#07070d]/55'
            : 'bg-gradient-to-br from-[#06060b]/88 via-[#07070d]/80 to-[#0d0814]/88'
        }`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#06060b] via-transparent to-[#06060b]/70" />
    </div>
  );
}
