import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { CuteIllustration, IllustrationMood } from './CuteIllustration';
import { ProposalFormValues, ProposalStatus } from '../types';
import { getEscapeMessage, resolveGreeting } from '../utils/proposalUtils';

interface ProposalCardInteractiveProps {
  proposal: ProposalFormValues;
  status: ProposalStatus;
  escapeAttempts: number;
  onEscapeAttempt?: () => void;
  onAccept?: () => void;
  onDecline?: () => void;
  compact?: boolean;
}

const SAFE_OFFSETS = [
  { x: 120, y: -110 },
  { x: -120, y: -96 },
  { x: 110, y: -160 },
  { x: -110, y: 60 },
  { x: 130, y: 55 },
  { x: 0, y: -150 },
];

export function ProposalCardInteractive({
  proposal,
  status,
  escapeAttempts,
  onEscapeAttempt,
  onAccept,
  onDecline: _onDecline,
  compact = false,
}: ProposalCardInteractiveProps) {
  const [noOffset, setNoOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const lastEscapeTimeRef = useRef<number>(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const yesBtnRef = useRef<HTMLButtonElement>(null);
  const noAnchorRef = useRef<HTMLSpanElement>(null);
  const noBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (escapeAttempts === 0 || status !== 'pending') {
      setNoOffset({ x: 0, y: 0 });
    }
  }, [escapeAttempts, status]);

  const resolvedGreeting = resolveGreeting(
    proposal.greeting || 'Dear [HER_NAME],',
    proposal.herName
  );

  const canEscape = status === 'pending';
  const escapeMessage = getEscapeMessage(escapeAttempts);

  const mood: IllustrationMood =
    status === 'accepted'
      ? 'ecstatic'
      : status === 'declined'
        ? 'gentle'
        : escapeAttempts > 0
          ? 'pleading'
          : 'idle';

  const getSafeBounds = () => {
    const anchorRect = noAnchorRef.current?.getBoundingClientRect();
    if (!anchorRect || typeof window === 'undefined') return null;

    const containerRect = compact
      ? rootRef.current?.parentElement?.getBoundingClientRect()
      : null;

    const padX = compact ? 12 : 20;
    const padTop = compact ? 12 : 72;
    const padBottom = compact ? 12 : 72;

    const boundLeft = (containerRect ? containerRect.left : 0) + padX;
    const boundRight = (containerRect ? containerRect.right : window.innerWidth) - padX;
    const boundTop = (containerRect ? containerRect.top : 0) + padTop;
    const boundBottom = (containerRect ? containerRect.bottom : window.innerHeight) - padBottom;

    const rawMinX = boundLeft - anchorRect.left;
    const rawMaxX = boundRight - anchorRect.width - anchorRect.left;
    const rawMinY = boundTop - anchorRect.top;
    const rawMaxY = boundBottom - anchorRect.height - anchorRect.top;

    return {
      anchorRect,
      minX: Math.min(rawMinX, rawMaxX),
      maxX: Math.max(rawMinX, rawMaxX),
      minY: Math.min(rawMinY, rawMaxY),
      maxY: Math.max(rawMinY, rawMaxY),
    };
  };

  const triggerEscape = (opts?: {
    clientX?: number;
    clientY?: number;
    forceMove?: boolean;
  }) => {
    if (!canEscape) return;
    const now = Date.now();
    const shouldCountAttempt = now - lastEscapeTimeRef.current >= 140;
    if (!opts?.forceMove && !shouldCountAttempt) return;
    if (shouldCountAttempt) {
      lastEscapeTimeRef.current = now;
    }

    const bounds = getSafeBounds();
    if (bounds) {
      const { anchorRect, minX, maxX, minY, maxY } = bounds;
      const yesRect = yesBtnRef.current?.getBoundingClientRect();
      const pointerX = opts?.clientX;
      const pointerY = opts?.clientY;

      const idealCandidates: Array<{ x: number; y: number; dist: number }> = [];
      const awayFromPointer: Array<{ x: number; y: number; dist: number }> = [];
      const allBounded: Array<{ x: number; y: number; dist: number }> = [];

      for (let i = 0; i < 48; i++) {
        const rx = minX + Math.random() * (maxX - minX);
        const ry = minY + Math.random() * (maxY - minY);
        const distFromCurrent = Math.hypot(rx - noOffset.x, ry - noOffset.y);
        const nextLeft = anchorRect.left + rx;
        const nextRight = nextLeft + anchorRect.width;
        const nextTop = anchorRect.top + ry;
        const nextBottom = nextTop + anchorRect.height;
        const centerX = nextLeft + anchorRect.width / 2;
        const centerY = nextTop + anchorRect.height / 2;

        const distFromPointer =
          pointerX !== undefined && pointerY !== undefined
            ? Math.hypot(centerX - pointerX, centerY - pointerY)
            : distFromCurrent;

        const scoreDist =
          pointerX !== undefined && pointerY !== undefined
            ? Math.min(distFromCurrent, distFromPointer)
            : distFromCurrent;

        const candidate = { x: Math.round(rx), y: Math.round(ry), dist: scoreDist };
        allBounded.push(candidate);

        const nearPointer =
          pointerX !== undefined &&
          pointerY !== undefined &&
          pointerX >= nextLeft - 72 &&
          pointerX <= nextRight + 72 &&
          pointerY >= nextTop - 72 &&
          pointerY <= nextBottom + 72;

        if (!nearPointer) {
          awayFromPointer.push(candidate);
        }

        const overlapsYes = yesRect
          ? nextLeft < yesRect.right + 14 &&
            nextRight > yesRect.left - 14 &&
            nextTop < yesRect.bottom + 14 &&
            nextBottom > yesRect.top - 14
          : false;

        if (!nearPointer && !overlapsYes) {
          idealCandidates.push(candidate);
        }
      }

      const poolSource =
        idealCandidates.length > 0
          ? idealCandidates
          : awayFromPointer.length > 0
            ? awayFromPointer
            : allBounded;

      if (poolSource.length > 0) {
        poolSource.sort((a, b) => b.dist - a.dist);
        const topPool = poolSource.slice(0, Math.min(5, poolSource.length));
        const picked = topPool[Math.floor(Math.random() * topPool.length)];
        setNoOffset({ x: picked.x, y: picked.y });
        if (shouldCountAttempt) {
          onEscapeAttempt?.();
        }
        return;
      }
    }

    const candidates = SAFE_OFFSETS.filter(
      (pos) => Math.abs(pos.x - noOffset.x) > 40 || Math.abs(pos.y - noOffset.y) > 40
    );
    const next = candidates[Math.floor(Math.random() * candidates.length)] || SAFE_OFFSETS[0];
    setNoOffset(next);
    if (shouldCountAttempt) {
      onEscapeAttempt?.();
    }
  };

  // Keep NO clamped inside visible bounds whenever YES grows and shifts layout
  useEffect(() => {
    if (!canEscape || escapeAttempts === 0) return;
    const clampToBounds = () => {
      const bounds = getSafeBounds();
      if (!bounds) return;
      setNoOffset((prev) => {
        const clampedX = Math.round(
          Math.max(bounds.minX, Math.min(bounds.maxX, prev.x))
        );
        const clampedY = Math.round(
          Math.max(bounds.minY, Math.min(bounds.maxY, prev.y))
        );
        if (clampedX !== prev.x || clampedY !== prev.y) {
          return { x: clampedX, y: clampedY };
        }
        return prev;
      });
    };
    const raf = window.requestAnimationFrame(clampToBounds);
    const timer = window.setTimeout(clampToBounds, 260);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [escapeAttempts, canEscape, compact]);

  const triggerEscapeRef = useRef(triggerEscape);
  triggerEscapeRef.current = triggerEscape;

  useEffect(() => {
    if (!canEscape || typeof window === 'undefined') return;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const btn = noBtnRef.current;
      if (!btn) return;

      const rect = btn.getBoundingClientRect();
      const buffer = compact ? 28 : 48;
      const insideDirect =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      const insideBuffer =
        e.clientX >= rect.left - buffer &&
        e.clientX <= rect.right + buffer &&
        e.clientY >= rect.top - buffer &&
        e.clientY <= rect.bottom + buffer;

      if (insideDirect || insideBuffer) {
        triggerEscapeRef.current({
          clientX: e.clientX,
          clientY: e.clientY,
          forceMove: insideDirect,
        });
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [canEscape, compact]);

  const handleYesClick = () => {
    if (status !== 'pending') return;
    try {
      confetti({
        particleCount: 75,
        spread: 72,
        origin: { y: 0.58 },
        colors: ['#E13B67', '#FF7597', '#FFB3C6', '#FDE047', '#FFFFFF'],
      });
    } catch {
      // Ignore confetti errors in restricted environments
    }
    onAccept?.();
  };

  const handleNoBlock = (e: React.SyntheticEvent) => {
    if (status !== 'pending') return;
    e.preventDefault();
    e.stopPropagation();
    const native = e.nativeEvent as Partial<MouseEvent & TouchEvent>;
    const clientX =
      typeof native.clientX === 'number'
        ? native.clientX
        : native.touches?.[0]?.clientX;
    const clientY =
      typeof native.clientY === 'number'
        ? native.clientY
        : native.touches?.[0]?.clientY;
    triggerEscape({ clientX, clientY, forceMove: true });
  };

  const effectiveOffset = canEscape ? noOffset : { x: 0, y: 0 };

  // Continuously grow the YES button larger with every NO click/escape attempt
  const yesPadX = compact
    ? Math.min(56, 24 + escapeAttempts * 4.5)
    : Math.min(104, 32 + escapeAttempts * 8);
  const yesPadY = compact
    ? Math.min(30, 12 + escapeAttempts * 3)
    : Math.min(48, 14 + escapeAttempts * 5);
  const yesFontSize = compact
    ? Math.min(32, 16 + escapeAttempts * 2.5)
    : Math.min(54, 18 + escapeAttempts * 4.5);

  if (status === 'declined') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="w-full max-w-md mx-auto py-8 px-4 text-center space-y-5"
      >
        <CuteIllustration mood="gentle" size={compact ? 'sm' : 'lg'} />
        <div className="space-y-2.5">
          <p className="text-sm font-medium text-[#8E6272]">{resolvedGreeting}</p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#5B1F35] leading-snug">
            That&apos;s okay. I respect your feelings. Thank you for being honest. ❤️
          </h2>
        </div>
        {proposal.myName?.trim() && (
          <p className="text-xs text-[#9E6B7E]">
            Wishing you all the best, {proposal.myName.trim()}
          </p>
        )}
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={rootRef}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={`w-full max-w-lg mx-auto text-center flex flex-col items-center justify-center ${
        compact ? 'py-4 px-2 space-y-4' : 'py-6 px-3 space-y-5 sm:space-y-6'
      }`}
    >
      <p className="text-sm sm:text-base font-medium text-[#8E5267] break-words">
        {resolvedGreeting}
      </p>

      <CuteIllustration mood={mood} size={compact ? 'sm' : 'lg'} />

      <div className="space-y-2 w-full">
        <h2
          className={`font-display font-bold text-[#7A1E3E] leading-tight break-words px-2 ${
            compact ? 'text-2xl' : 'text-3xl sm:text-4xl'
          }`}
        >
          {escapeMessage || proposal.question || 'Will you be mine? ❤️'}
        </h2>
        {escapeMessage && (
          <p className="text-xs sm:text-sm text-[#9E5A71]">
            {proposal.question || 'Will you be mine? ❤️'}
          </p>
        )}
      </div>

      {/* Unified YES / NO Buttons directly on the soft pink canvas */}
      <div className="relative flex flex-wrap items-center justify-center gap-4 sm:gap-5 pt-2">
        <motion.button
          ref={yesBtnRef}
          type="button"
          animate={{
            paddingLeft: yesPadX,
            paddingRight: yesPadX,
            paddingTop: yesPadY,
            paddingBottom: yesPadY,
            fontSize: yesFontSize,
          }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 320, damping: 20 }}
          onClick={handleYesClick}
          className="relative z-10 min-h-[56px] min-w-[140px] max-w-[92vw] rounded-2xl bg-[#279361] text-white font-bold tracking-wide hover:bg-[#1F7D52] transition-colors shadow-[0_10px_24px_-8px_rgba(39,147,97,0.45)] cursor-pointer select-none leading-tight"
        >
          {proposal.yesText || 'YES'}
        </motion.button>

        <span ref={noAnchorRef} className="relative z-30 inline-block">
          <motion.button
            ref={noBtnRef}
            type="button"
            tabIndex={-1}
            animate={{ x: effectiveOffset.x, y: effectiveOffset.y }}
            transition={{ type: 'spring', stiffness: 700, damping: 30, mass: 0.6 }}
            onPointerEnter={(e) => {
              if (e.pointerType !== 'touch' && canEscape) {
                triggerEscape({ clientX: e.clientX, clientY: e.clientY, forceMove: true });
              }
            }}
            onPointerDown={handleNoBlock}
            onMouseDown={handleNoBlock}
            onTouchStart={handleNoBlock}
            onFocus={(e) => {
              e.currentTarget.blur();
              triggerEscape({ forceMove: true });
            }}
            onKeyDown={handleNoBlock}
            onClick={handleNoBlock}
            className="relative z-30 min-h-[48px] min-w-[112px] px-6 py-3 rounded-2xl bg-[#DE4559] text-white font-bold text-base hover:bg-[#C73549] transition-colors shadow-[0_8px_20px_-8px_rgba(222,69,89,0.4)] cursor-pointer select-none touch-none"
          >
            {proposal.noText || 'NO'}
          </motion.button>
        </span>
      </div>

      <AnimatePresence>
        {proposal.myName?.trim() && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs text-[#9E6B7E] pt-1"
          >
            From {proposal.myName.trim()}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
