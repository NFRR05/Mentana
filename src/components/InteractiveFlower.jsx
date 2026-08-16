import React, { useEffect, useRef } from 'react';
import MentanaLogo from './MentanaLogo';

const InteractiveFlower = ({
  size = 400,
  position = { top: '100px', right: '-150px' },
  rotateDirection = 1, // 1 for clockwise, -1 for counter-clockwise
  baseRotation = 0,
  speed = 0.3,
  parallaxSpeed = 0,
  color = '#fbf8a2',
  className = ''
}) => {
  const flowerRef = useRef(null);
  const targetRotation = useRef(baseRotation);
  const currentRotation = useRef(baseRotation);
  const targetParallaxY = useRef(0);
  const currentParallaxY = useRef(0);
  const mouseTarget = useRef({ x: 0, y: 0, rot: 0 });
  const currentMouse = useRef({ x: 0, y: 0, rot: 0 });
  const animFrameId = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!flowerRef.current) return;
      const scrollY = window.scrollY;
      targetRotation.current = baseRotation + (scrollY * speed * 0.35 * rotateDirection);
      if (parallaxSpeed !== 0) {
        targetParallaxY.current = scrollY * parallaxSpeed;
      }
    };

    const handleMouseMove = (e) => {
      if (!flowerRef.current) return;
      const rect = flowerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distX = e.clientX - centerX;
      const distY = e.clientY - centerY;
      const distance = Math.hypot(distX, distY);

      // Only react if cursor is within 500px radius
      if (distance < 550) {
        const influence = (1 - distance / 550);
        mouseTarget.current = {
          x: (distX * 0.08) * influence,
          y: (distY * 0.08) * influence,
          rot: (distX * 0.04) * influence
        };
      } else {
        mouseTarget.current = { x: 0, y: 0, rot: 0 };
      }
    };

    const animate = () => {
      // Smooth interpolation for rotation (scroll + base)
      currentRotation.current += (targetRotation.current - currentRotation.current) * 0.08;
      currentParallaxY.current += (targetParallaxY.current - currentParallaxY.current) * 0.08;
      
      // Smooth interpolation for mouse interaction
      currentMouse.current.x += (mouseTarget.current.x - currentMouse.current.x) * 0.08;
      currentMouse.current.y += (mouseTarget.current.y - currentMouse.current.y) * 0.08;
      currentMouse.current.rot += (mouseTarget.current.rot - currentMouse.current.rot) * 0.08;

      if (flowerRef.current) {
        const totalRot = currentRotation.current + currentMouse.current.rot;
        const totalY = currentMouse.current.y + currentParallaxY.current;
        flowerRef.current.style.transform = `translate3d(${currentMouse.current.x}px, ${totalY}px, 0) rotate(${totalRot}deg)`;
      }

      animFrameId.current = requestAnimationFrame(animate);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    
    handleScroll();
    animFrameId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, [baseRotation, rotateDirection, speed, parallaxSpeed]);

  return (
    <div
      ref={flowerRef}
      className={`interactive-brand-flower ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        position: 'absolute',
        ...position,
        pointerEvents: 'none',
        zIndex: 0,
        willChange: 'transform',
        transition: 'filter 0.3s ease'
      }}
      aria-hidden="true"
    >
      <MentanaLogo size={size} color={color} style={{ width: '100%', height: '100%', display: 'block' }} />
    </div>
  );
};

export default InteractiveFlower;
