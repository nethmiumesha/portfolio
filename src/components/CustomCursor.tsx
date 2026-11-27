import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const CustomCursor: React.FC = () => {
  const [cursorText, setCursorText] = useState('');
  const [cursorVariant, setCursorVariant] = useState<'default' | 'hover' | 'project' | 'card' | 'text'>('default');
  const [isVisible, setIsVisible] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 350, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Trailing dot with slightly higher lag
  const trailConfig = { damping: 32, stiffness: 180, mass: 0.8 };
  const trailX = useSpring(mouseX, trailConfig);
  const trailY = useSpring(mouseY, trailConfig);

  useEffect(() => {
    const checkPointer = () => {
      const fine = window.matchMedia('(pointer: fine)').matches && !('ontouchstart' in window);
      setIsFinePointer(fine);
      if (fine && !prefersReducedMotion) {
        document.documentElement.classList.add('custom-cursor-active');
      } else {
        document.documentElement.classList.remove('custom-cursor-active');
      }
    };

    checkPointer();
    window.addEventListener('resize', checkPointer);

    if (!isFinePointer || prefersReducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      // Check target element attributes
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest('[data-cursor]') as HTMLElement | null;
      const cursorTextTarget = target.closest('[data-cursor-text]') as HTMLElement | null;
      const isClickable = target.closest('a, button, [role="button"], input, select, textarea');

      if (cursorTextTarget) {
        const text = cursorTextTarget.getAttribute('data-cursor-text') || 'VIEW';
        setCursorText(text);
        setCursorVariant('project');
      } else if (cursorTarget) {
        const variant = (cursorTarget.getAttribute('data-cursor') || 'hover') as any;
        setCursorText('');
        setCursorVariant(variant);
      } else if (isClickable) {
        setCursorText('');
        setCursorVariant('hover');
      } else {
        setCursorText('');
        setCursorVariant('default');
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('resize', checkPointer);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, [isFinePointer, prefersReducedMotion, isVisible, mouseX, mouseY]);

  if (!isFinePointer || prefersReducedMotion || !isVisible) {
    return null;
  }

  const variants = {
    default: {
      width: 12,
      height: 12,
      backgroundColor: '#bbf438',
      borderColor: 'transparent',
      opacity: 0.9,
    },
    hover: {
      width: 44,
      height: 44,
      backgroundColor: 'rgba(187, 244, 56, 0.12)',
      borderColor: '#bbf438',
      borderWidth: 1.5,
      opacity: 1,
    },
    project: {
      width: 90,
      height: 90,
      backgroundColor: '#bbf438',
      borderColor: 'transparent',
      opacity: 0.98,
    },
    card: {
      width: 52,
      height: 52,
      backgroundColor: 'rgba(187, 244, 56, 0.15)',
      borderColor: '#bbf438',
      borderWidth: 1.5,
      opacity: 1,
    },
    text: {
      width: 4,
      height: 28,
      backgroundColor: '#bbf438',
      borderRadius: 2,
      opacity: 0.8,
    },
  };

  return (
    <>
      {/* Subtle Trailing Glow */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9998] rounded-full mix-blend-screen"
        style={{
          x: trailX,
          y: trailY,
          translateX: '-50%',
          translateY: '-50%',
          width: 32,
          height: 32,
          backgroundColor: 'rgba(187, 244, 56, 0.12)',
          filter: 'blur(8px)',
        }}
      />

      {/* Main Cursor Element */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] flex items-center justify-center rounded-full"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={cursorVariant}
        variants={variants}
        transition={{ type: 'spring', damping: 25, stiffness: 350 }}
      >
        {cursorText && (
          <span className="text-[10px] font-mono font-bold tracking-wider text-background uppercase select-none px-2 text-center leading-tight">
            {cursorText}
          </span>
        )}
      </motion.div>
    </>
  );
};
