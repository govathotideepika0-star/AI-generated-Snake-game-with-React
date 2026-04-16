import { motion } from 'motion/react';

interface GlitchTextProps {
  text: string;
  className?: string;
}

export default function GlitchText({ text, className = "" }: GlitchTextProps) {
  return (
    <div className={`relative inline-block ${className}`}>
      <motion.span
        className="relative z-10"
        animate={{
          x: [0, -1, 1, -1, 0],
          y: [0, 1, -1, 1, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 0.2,
          ease: "linear",
        }}
      >
        {text}
      </motion.span>
      <motion.span
        className="absolute top-0 left-0 text-neon-magenta opacity-70 z-0"
        animate={{
          x: [-2, 2, -1, 1, -2],
          opacity: [0.7, 0.3, 0.7, 0.3, 0.7],
        }}
        transition={{
          repeat: Infinity,
          duration: 0.1,
          ease: "linear",
        }}
      >
        {text}
      </motion.span>
      <motion.span
        className="absolute top-0 left-0 text-neon-cyan opacity-70 z-0"
        animate={{
          x: [2, -2, 1, -1, 2],
          opacity: [0.7, 0.3, 0.7, 0.3, 0.7],
        }}
        transition={{
          repeat: Infinity,
          duration: 0.15,
          ease: "linear",
        }}
      >
        {text}
      </motion.span>
    </div>
  );
}
