import { useEffect, useRef, useState } from 'react';
import { getLessonCharacterTheme, MAIN_CURSOR_CONFIG } from '../data/narutoTheme';

interface CustomCursorProps {
  lessonTopicId: string | null;
  resetNonce?: number;
}

export default function CustomCursor({
  lessonTopicId,
  resetNonce = 0,
}: CustomCursorProps) {
  const [finePointerSupported, setFinePointerSupported] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isNativeField, setIsNativeField] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const cursorRef = useRef<HTMLDivElement>(null);
  const targetPos = useRef({ x: -120, y: -120 });
  const currentPos = useRef({ x: -120, y: -120 });
  const rafId = useRef<number>(0);

  const lessonTheme = getLessonCharacterTheme(lessonTopicId);

  // Reset hover/press state cleanly if visual reset is triggered
  useEffect(() => {
    setIsInteractive(false);
    setIsPressed(false);
  }, [resetNonce, lessonTopicId]);

  // Enable custom symbol cursor on fine desktop pointers (disabled on touch devices)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

    const syncCursorClass = () => {
      const supported = finePointer.matches;
      setFinePointerSupported(supported);
      if (supported) {
        document.body.classList.add('custom-cursor-active');
      } else {
        document.body.classList.remove('custom-cursor-active');
      }
    };

    syncCursorClass();
    finePointer.addEventListener('change', syncCursorClass);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      finePointer.removeEventListener('change', syncCursorClass);
    };
  }, []);

  // Smooth requestAnimationFrame pointer tracking
  useEffect(() => {
    if (!finePointerSupported) {
      setVisible(false);
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lerpFactor = reducedMotion ? 1 : 0.36;

    const isCodeOrInput = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      return Boolean(
        target.closest(
          'input, textarea, select, [contenteditable="true"], [data-cursor="code"]',
        ),
      );
    };

    const isClickable = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      return Boolean(
        target.closest(
          'a, button, [role="button"], label, [data-cursor="button"], [data-cursor="card"], [data-cursor="lesson-card"], [data-cursor="nav"]',
        ),
      );
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        setVisible(false);
        return;
      }
      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;
      if (currentPos.current.x < -50) {
        currentPos.current.x = e.clientX;
        currentPos.current.y = e.clientY;
      }
      setVisible(true);
      setIsNativeField(isCodeOrInput(e.target));
      setIsInteractive(isClickable(e.target));
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      setIsPressed(true);
    };

    const onPointerUp = () => {
      setIsPressed(false);
    };

    const onMouseLeave = () => {
      setVisible(false);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    const tick = () => {
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * lerpFactor;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * lerpFactor;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0)`;
      }

      rafId.current = requestAnimationFrame(tick);
    };
    rafId.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(rafId.current);
    };
  }, [finePointerSupported]);

  if (!finePointerSupported) {
    return null;
  }

  const showSymbol = visible && !isNativeField;
  const scale = isPressed ? 0.86 : isInteractive ? 1.14 : 1;

  // Main Page -> Six Paths symbol with purple-orange glow; Lesson Page -> Lesson character symbol + glow
  const symbolSrc = lessonTheme ? lessonTheme.cursorSymbol : MAIN_CURSOR_CONFIG.symbol;
  const symbolSize = lessonTheme ? 36 : MAIN_CURSOR_CONFIG.size;
  const glowFilter = lessonTheme
    ? `drop-shadow(0 0 6px ${lessonTheme.cursorGlow}) drop-shadow(0 0 14px ${lessonTheme.cursorGlow})`
    : `drop-shadow(0 0 6px ${MAIN_CURSOR_CONFIG.glowPrimary}) drop-shadow(0 0 12px ${MAIN_CURSOR_CONFIG.glowSecondary})`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      <div
        ref={cursorRef}
        style={{
          left: 0,
          top: 0,
          willChange: 'transform',
          opacity: showSymbol ? 1 : 0,
          transition: 'opacity 100ms ease',
        }}
        className="fixed"
      >
        <img
          src={symbolSrc}
          alt=""
          draggable={false}
          style={{
            width: symbolSize,
            height: symbolSize,
            transform: `translate(-50%, -50%) scale(${scale})`,
            transition: 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1)',
            filter: glowFilter,
          }}
          className="block select-none object-contain"
        />
      </div>
    </div>
  );
}
