"use client";

import { useEffect, useRef } from "react";

const shapes = ["✳", "◒", "✿", "◡", "✦", "✹", "◉", "✽"];

// Simulate in local CSS pixels. Keep pointer capture on the shape during a throw.
export function Playground({ active }: { active: boolean }) {
  const area = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = area.current;
    if (!active || !box) return;
    const balls = Array.from(box.children, (child, i) => ({
      el: child as HTMLElement, x: 0, y: 0, vx: 0, vy: 0, angle: i * 36, held: false,
    }));
    let width = 0, height = 0, size = 1, frame = 0;
    const reset = () => {
      width = box.clientWidth;
      height = box.clientHeight;
      size = balls[0].el.offsetWidth;
      balls.forEach((ball, i) => {
        ball.x = (width - size) * ((i * 5) % balls.length) / (balls.length - 1);
        ball.y = -size * (1 + i * .75);
        ball.vx = 30 * (i % 3 - 1);
        ball.vy = 0;
      });
    };
    reset();
    const resize = new ResizeObserver(reset);
    resize.observe(box);
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(.025, (now - last) / 1000);
      last = now;
      for (const b of balls) {
        if (b.held) continue;
        b.vy += 1350 * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.angle += b.vx * dt * 90 / size;
      }
      for (let i = 0; i < balls.length; i++) {
        const a = balls[i];
        for (const b of balls.slice(i + 1)) {
          const dx = b.x - a.x, dy = b.y - a.y;
          const d = Math.hypot(dx, dy);
          if (!d || d >= size || a.held && b.held) continue;
          const nx = dx / d, ny = dy / d;
          const share = a.held || b.held ? 1 : .5;
          const overlap = (size - d) * share;
          const impulse = Math.min(0, (b.vx - a.vx) * nx + (b.vy - a.vy) * ny) * 1.48 * share;
          if (!a.held) {
            a.x -= nx * overlap; a.y -= ny * overlap;
            a.vx += nx * impulse; a.vy += ny * impulse;
          }
          if (!b.held) {
            b.x += nx * overlap; b.y += ny * overlap;
            b.vx -= nx * impulse; b.vy -= ny * impulse;
          }
        }
        if (a.x < 0 || a.x > width - size) {
          a.x = Math.max(0, Math.min(width - size, a.x));
          a.vx *= -.65;
        }
        if (a.y > height - size) {
          a.y = height - size;
          a.vy = a.vy < 45 ? 0 : a.vy * -.56;
          a.vx *= .94;
        }
        a.el.style.transform = `translate3d(${a.x}px,${a.y}px,0) rotate(${a.angle}deg)`;
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    for (const b of balls) {
      b.el.onpointerdown = e => {
        b.el.setPointerCapture(e.pointerId);
        b.held = true;
        b.vx = b.vy = 0;
      };
      b.el.onpointermove = e => {
        if (!b.el.hasPointerCapture(e.pointerId)) return;
        const rect = box.getBoundingClientRect();
        const x = e.clientX - rect.left - size / 2, y = e.clientY - rect.top - size / 2;
        b.vx = Math.min(950, Math.max(-950, (x - b.x) * 35));
        b.vy = Math.min(950, Math.max(-950, (y - b.y) * 35));
        b.x = x; b.y = Math.max(0, y);
      };
      b.el.onlostpointercapture = () => { b.held = false; };
    }
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      balls.forEach(({ el }) => {
        el.onpointerdown = el.onpointermove = el.onlostpointercapture = null;
        el.style.removeProperty("transform");
      });
    };
  }, [active]);

  return (
    <div ref={area} className="floor" data-active={active} aria-hidden>
      {shapes.map(shape => <div key={shape} data-drag={active}>{shape}</div>)}
    </div>
  );
}
