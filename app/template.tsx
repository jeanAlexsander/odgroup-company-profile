"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(false);

  if (reduce || done) return <>{children}</>;

  return (
    <>
      <motion.div
        className="intro-curtain"
        aria-hidden
        initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 100% 0%)" }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        onAnimationComplete={() => setDone(true)}
      >
        <motion.div
          className="intro-mark"
          initial={{ opacity: 0, scale: 0.8, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
        >
          <span className="intro-leaf" aria-hidden>
            ✳
          </span>
          <span>Oemah Daun Groups</span>
        </motion.div>
      </motion.div>
      {children}
    </>
  );
}
