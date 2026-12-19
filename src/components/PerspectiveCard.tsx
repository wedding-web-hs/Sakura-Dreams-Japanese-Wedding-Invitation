import React, { useRef, useState } from 'react';

interface PerspectiveCardProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}

/**
 * Interactive 3D CSS perspective-based invitation card with dynamic rice-paper light sheen.
 */
export const PerspectiveCard: React.FC<PerspectiveCardProps> = ({
  children,
  className = '',
  intensity = 7.5,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState('rotateX(0deg) rotateY(0deg)');
  const [sheenBg, setSheenBg] = useState(
    'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.22), transparent 60%)'
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotY = (px - 0.5) * intensity * 2;
    const rotX = -(py - 0.5) * intensity * 1.6;

    setTransform(`rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`);
    setSheenBg(
      `radial-gradient(circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(
        1
      )}%, rgba(255, 253, 248, 0.34), rgba(232, 181, 193, 0.08) 38%, transparent 68%)`
    );
  };

  const handlePointerLeave = () => {
    setTransform('rotateX(0deg) rotateY(0deg)');
  };

  return (
    <div
      className={`perspective-card-outer ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div
        ref={cardRef}
        className="perspective-card-inner"
        style={{ transform }}
      >
        <div
          className="perspective-card-sheen"
          style={{ background: sheenBg }}
          aria-hidden="true"
        />
        {children}
      </div>
    </div>
  );
};
