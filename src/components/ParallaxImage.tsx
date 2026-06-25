import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

type ParallaxImageProps = {
  src: string;
  alt: string;
  className?: string;
  /** parallax travel in px across the element's scroll range */
  strength?: number;
  /** stagger the entrance reveal */
  delay?: number;
};

/**
 * An image inside an overflow-clipped frame.
 * - Entrance (on load / refresh): the frame wipes open with a clip-path reveal
 *   while the oversized image settles from a slight zoom.
 * - The image drifts vertically as the frame scrolls through the page (parallax).
 * - On hover the image scales up slightly (image zoom), clipped by the frame.
 */
export function ParallaxImage({
  src,
  alt,
  className,
  strength = 80,
  delay = 0,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-strength, strength]);

  return (
    <div ref={ref} className={`frame ${className ?? ""}`}>
      <motion.div
        className="frame__reveal"
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay }}
      >
        <motion.img
          src={src}
          alt={alt}
          className="frame__img"
          style={{ y, willChange: "transform" }}
          initial={{ scale: 1.35 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1], delay }}
          draggable={false}
        />
      </motion.div>
    </div>
  );
}
