import React, {useEffect, useRef} from 'react';

// A broad translucent spotlight behind the content; never captures clicks.
export default function CometHero({children, as: Tag = 'section', className = 'hero'}) {
  const bannerRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const banner = bannerRef.current;
    const glow = glowRef.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, lastTime = 0, active = false;
    let x = 0, y = 0, targetX = 0, targetY = 0;

    function draw(time) {
      const delta = lastTime ? Math.min(time - lastTime, 50) : 16;
      lastTime = time;
      const ease = 1 - Math.exp(-delta / 95);
      x += (targetX - x) * ease;
      y += (targetY - y) * ease;
      glow.style.setProperty('--glow-x', `${x}px`);
      glow.style.setProperty('--glow-y', `${y}px`);
      if (active && Math.hypot(targetX - x, targetY - y) > .2) {
        frame = requestAnimationFrame(draw);
      } else { frame = 0; lastTime = 0; }
    }
    function move(event) {
      if (motion.matches || event.pointerType === 'touch') return;
      const bounds = banner.getBoundingClientRect();
      targetX = event.clientX - bounds.left;
      targetY = event.clientY - bounds.top + banner.scrollTop;
      glow.parentElement.style.height = `${banner.scrollHeight}px`;
      if (!active) {
        x = targetX; y = targetY;
        glow.style.setProperty('--glow-size', `${banner.classList.contains('sidebar') ? Math.max(bounds.width * 2.5, bounds.height * .9) : Math.max(bounds.width * 1.5, bounds.height * 3)}px`);
        glow.style.setProperty('--glow-x', `${x}px`);
        glow.style.setProperty('--glow-y', `${y}px`);
        glow.style.opacity = '1';
        active = true;
      }
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function leave() {
      active = false;
      glow.style.opacity = '0';
      cancelAnimationFrame(frame);
      frame = 0; lastTime = 0;
    }
    const visibility = () => { if (document.hidden) leave(); };
    banner.addEventListener('pointermove', move, {passive: true});
    banner.addEventListener('pointerleave', leave);
    motion.addEventListener('change', leave);
    window.addEventListener('resize', leave);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      leave();
      banner.removeEventListener('pointermove', move);
      banner.removeEventListener('pointerleave', leave);
      motion.removeEventListener('change', leave);
      window.removeEventListener('resize', leave);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);

  return <Tag className={className} ref={bannerRef}>{children}<div className="glow-layer" aria-hidden="true"><div className="hero-glow" ref={glowRef}/></div></Tag>;
}
