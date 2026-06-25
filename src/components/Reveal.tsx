import { motion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children?: ReactNode;
  className?: string;
  delay?: number;
  /** when set, splits this text into words that stagger in */
  asWords?: string;
};

/**
 * Text-appear effect. Content fades up and into place on mount (so it always
 * plays on load / refresh). Pass `asWords` for a per-word masked stagger,
 * used on the larger captions.
 */
export function Reveal({ children, className, delay = 0, asWords }: RevealProps) {
  if (asWords) {
    const words = asWords.split(" ");
    return (
      <motion.p
        className={className}
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.025, delayChildren: delay }}
      >
        {words.map((word, i) => (
          <span key={i} style={{ display: "inline-block", overflow: "hidden" }}>
            <motion.span
              style={{ display: "inline-block", willChange: "transform" }}
              variants={{ hidden: { y: "110%" }, visible: { y: 0 } }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        ))}
      </motion.p>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
