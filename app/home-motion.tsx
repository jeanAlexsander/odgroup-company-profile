"use client";

import { animate, inView, motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useCompact } from "./about/scene";
import { useReducedMotion } from "./work/use-reduced-motion";

const frames = ["home/showcase", "work/trails-wa-mobile-app", "work/loam",
  "work/peoplekind", "work/exposing-surveillance"];

export function Reel() {
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const small = useCompact();
  const reduce = useReducedMotion();
  const still = small || reduce;
  const [index, setIndex] = useState(0);
  const [playing, play] = useState(false);
  const { scrollYProgress } = useScroll({
    target: track, offset: ["start 0.5", "start start", "end end", "end 0.5"],
  });
  const progress = useTransform(scrollYProgress, [0, 1/3, 2/3, 1], [0, 1, 1, 0]);
  const marginInline = useMotionTemplate`calc(-1 * var(--gutter) * ${progress})`;
  const borderRadius = useTransform(progress, [0, 1], [30, 0]);
  const { scrollYProgress: theme } = useScroll({ target:track, offset:["start start", "end start"] });
  const color = useTransform(theme, [0, .25], ["#f3f3e9", "#b488f1"]);

  useEffect(() => {
    if (!playing || reduce) return;
    const interval = setInterval(() => setIndex(i => (i + 1) % frames.length), 2400);
    return () => clearInterval(interval);
  }, [playing, reduce]);

  return (
    <motion.div className="reel-backdrop" style={{ backgroundColor: reduce ? "#f3f3e9" : color }}>
      <div className="reel-track" ref={track}>
        <motion.div className="reel" style={still ? { marginInline:0, borderRadius:20 } : { marginInline, borderRadius }}>
          <img src="/home/showcase.webp" className="home-showcase" fetchPriority="high"
            width="1536" height="1024" alt="A tablet and phone displaying an illustrated terrain map" />
          <button className="action" onClick={() => {
            setIndex(0); play(!reduce); dialog.current?.showModal();
          }}>See Showreel <span aria-hidden>↗</span></button>
        </motion.div>
      </div>
      <dialog className="reel-dialog" ref={dialog} onClose={() => play(false)} aria-label="Project showreel" data-lenis-prevent>
        <img key={index} src={"/" + frames[index] + ".webp"} alt={"Project " + (index + 1) + " of " + frames.length} />
        <button className="close-reel" onClick={() => dialog.current?.close()} aria-label="Close showreel">×</button>
        <div>
          <button aria-label="Previous image" onClick={() => setIndex((index + frames.length - 1) % frames.length)}>←</button>
          {!reduce && <button onClick={() => play(!playing)}>{playing ? "Pause" : "Play"}</button>}
          <button aria-label="Next image" onClick={() => setIndex((index + 1) % frames.length)}>→</button>
        </div>
      </dialog>
    </motion.div>
  );
}

export function Stat({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (visible || reduce || typeof IntersectionObserver !== "function" || !ref.current) return;
    return inView(ref.current, () => { setVisible(true); });
  }, [visible, reduce]);
  useEffect(() => {
    if (visible && !reduce) {
      const controls = animate(0, value, {
        duration:1.4, ease:[.16,1,.3,1],
        onUpdate: v => { if (ref.current) ref.current.textContent = String(Math.round(v)); },
      });
      return () => controls.stop();
    }
    if (ref.current) ref.current.textContent = String(value);
  }, [visible, reduce, value]);
  return <b><span ref={ref}>{value}</span>{suffix}</b>;
}

export function Feed({ children }: { children: React.ReactNode }) {
  const [dragging, setDragging] = useState(false);
  const drag = useRef({ start:0, scroll:0, moved:false });
  return (
    <div className="home-feed" data-dragging={dragging}
      onDragStart={e => e.preventDefault()}
      onPointerDown={e => {
        if (e.pointerType !== "mouse" || e.button !== 0) return;
        drag.current = { start:e.clientX, scroll:e.currentTarget.scrollLeft, moved:false };
        setDragging(true);
      }}
      onPointerMove={e => {
        if (!dragging) return;
        const dx = e.clientX - drag.current.start;
        if (Math.abs(dx) > 5) {
          drag.current.moved = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          e.currentTarget.scrollLeft = drag.current.scroll - dx;
        }
      }}
      onClickCapture={e => { if (drag.current.moved && e.detail) e.preventDefault(); drag.current.moved=false; }}
      onPointerUp={() => setDragging(false)}
      onPointerLeave={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
    >{children}</div>
  );
}
