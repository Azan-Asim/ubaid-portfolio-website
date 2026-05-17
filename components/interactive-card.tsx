'use client';

import { useRef } from 'react';
import { useMousePosition } from '@/hooks/use-mouse-position';
import { calculateTilt, getTiltTransform } from '@/lib/tilt-effect';
import { motion } from 'framer-motion';

interface InteractiveCardProps {
  children: React.ReactNode;
  className?: string;
  enableTilt?: boolean;
  glowColor?: string;
}

export const InteractiveCard = ({
  children,
  className = '',
  enableTilt = true,
  glowColor = 'rgba(88, 166, 255, 0.3)',
}: InteractiveCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const mousePosition = useMousePosition();

  const handleMouseMove = () => {
    if (!cardRef.current || !enableTilt) return;

    const rect = cardRef.current.getBoundingClientRect();
    const tilt = calculateTilt(
      mousePosition.x,
      mousePosition.y,
      rect,
      { maxTilt: 15, scale: 1.02, perspective: 1000 }
    );

    cardRef.current.style.transform = getTiltTransform(tilt);
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{ boxShadow: `0 0 30px ${glowColor}` }}
      className={`relative transition-all duration-300 ${className}`}
      style={{
        transformStyle: 'preserve-3d',
      }}
    >
      {children}
    </motion.div>
  );
};
