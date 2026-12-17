"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useReducedMotion } from "../work/use-reduced-motion";
import { Cover } from "./cover";
import type { Story } from "./stories";

export function Article({ story }: { story: Story }) {
  const ref = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useState(false);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target:ref, offset:["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-60%", "-40%"]);
  const spring = { stiffness:170, damping:22 };
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);

  return (
    <article ref={ref} className="story" id={story.slug} data-reveal="up"
      onPointerMove={event => {
        if (reduce || event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        rotateX.set((.5 - (event.clientY - rect.top) / rect.height) * 4);
        rotateY.set(((event.clientX - rect.left) / rect.width - .5) * 4);
      }}
      onPointerLeave={() => { rotateX.set(0); rotateY.set(0); }}>
      <motion.div className="story-inner" style={reduce ? {} : {
        z:50, scale:1 - 50 / 1500, rotateX, rotateY, transformOrigin:"center center -50px",
      }}>
        <div className="story-image">
          <motion.div style={{ y: reduce ? "-50%" : y }}><Cover story={story} /></motion.div>
        </div>
        <div className="story-content">
          <h2>{story.title}</h2>
          <div>{story.topic} <span className="story-star">✳</span> 1 min read</div>
          <p>{story.summary}</p>
          <div className="story-meta">
            <button className="action" aria-expanded={expanded}
              aria-controls={story.slug + "-body"} onClick={() => setExpanded(!expanded)}>
              {expanded ? "Close" : "Read Article"} <span aria-hidden>{expanded ? "↑" : "→"}</span>
            </button>
            <span>Studio Journal</span><span>{story.date}</span>
          </div>
        </div>
      </motion.div>
      <div id={story.slug + "-body"}>
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div className="story-body" initial={{ height:0, opacity:0 }}
              animate={{ height:"auto", opacity:1 }} exit={{ height:0, opacity:0 }}
              transition={{ duration:reduce ? 0 : .45, ease:[.19,1,.22,1] }}>
              {story.body.split("\n\n").map(para => <p key={para}>{para}</p>)}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  );
}
