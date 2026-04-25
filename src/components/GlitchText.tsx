import { motion } from 'motion/react';
import React from 'react';

interface GlitchTextProps {
  text: string;
  className?: string;
}

export const GlitchText: React.FC<GlitchTextProps> = ({ text, className }) => {
  return (
    <div className={`relative inline-block ${className}`}>
      <motion.span
        animate={{
          x: [-1, 1, -1],
          opacity: [0.8, 1, 0.8],
        }}
        transition={{
          repeat: Infinity,
          duration: 0.1,
        }}
        className="absolute top-0 left-0 text-[#ff00ff] z-[-1] blur-[1px]"
      >
        {text}
      </motion.span>
      <motion.span
        animate={{
          x: [1, -1, 1],
          opacity: [0.8, 1, 0.8],
        }}
        transition={{
          repeat: Infinity,
          duration: 0.12,
        }}
        className="absolute top-0 left-0 text-[#00ffff] z-[-1] blur-[1px]"
      >
        {text}
      </motion.span>
      <span className="relative z-10">{text}</span>
    </div>
  );
};
