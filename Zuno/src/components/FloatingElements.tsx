"use client"

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const FloatingElements = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -500]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.2, 0.8]);

  return (
    <div 
      ref={ref}
      className="absolute inset-0 overflow-hidden pointer-events-none"
    >
      {/* Large floating organic shapes - matches Zuno's background elements */}
      <motion.div
        style={{ y: y1, scale }}
        className="absolute -top-64 -left-64 w-[800px] h-[800px]"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.1, 1],
        }}
        transition={{
          rotate: { duration: 120, repeat: Infinity, ease: "linear" },
          scale: { duration: 20, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        <div className="w-full h-full bg-gradient-to-br from-accent-green/8 via-accent-green/3 to-transparent rounded-full blur-3xl opacity-60" />
      </motion.div>

      <motion.div
        style={{ y: y2, rotate }}
        className="absolute -top-32 -right-32 w-[600px] h-[600px]"
        animate={{
          rotate: [360, 0],
          scale: [0.8, 1.2, 0.8],
        }}
        transition={{
          rotate: { duration: 100, repeat: Infinity, ease: "linear" },
          scale: { duration: 25, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        <div className="w-full h-full bg-gradient-to-tl from-accent-green/6 via-transparent to-accent-green/4 rounded-full blur-3xl opacity-80" />
      </motion.div>

      <motion.div
        style={{ y: y3 }}
        className="absolute -bottom-48 -left-48 w-[700px] h-[700px]"
        animate={{
          rotate: [0, -360],
          scale: [1.1, 0.9, 1.1],
        }}
        transition={{
          rotate: { duration: 150, repeat: Infinity, ease: "linear" },
          scale: { duration: 30, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        <div className="w-full h-full bg-gradient-to-tr from-accent-green/5 via-accent-green/2 to-transparent rounded-full blur-3xl opacity-70" />
      </motion.div>

      <motion.div
        style={{ y: y1 }}
        className="absolute top-1/3 right-1/4 w-[400px] h-[400px]"
        animate={{
          rotate: [90, 450],
          scale: [0.9, 1.3, 0.9],
          x: [-50, 50, -50],
          y: [-30, 30, -30]
        }}
        transition={{
          rotate: { duration: 80, repeat: Infinity, ease: "linear" },
          scale: { duration: 35, repeat: Infinity, ease: "easeInOut" },
          x: { duration: 40, repeat: Infinity, ease: "easeInOut" },
          y: { duration: 45, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        <div className="w-full h-full bg-gradient-to-br from-accent-green/4 via-transparent to-accent-green/2 rounded-full blur-3xl opacity-50" />
      </motion.div>

      {/* Smaller floating elements for depth */}
      {Array.from({ length: 12 }).map((_, index) => (
        <motion.div
          key={index}
          style={{ 
            y: index % 3 === 0 ? y1 : index % 3 === 1 ? y2 : y3,
            left: `${10 + (index * 7) % 80}%`,
            top: `${5 + (index * 11) % 80}%`,
            width: `${60 + (index * 20) % 100}px`,
            height: `${60 + (index * 20) % 100}px`,
          }}
          className="absolute rounded-full blur-2xl"
          animate={{
            x: [
              Math.sin(index * 0.5) * 100, 
              Math.sin(index * 0.5 + Math.PI) * 100, 
              Math.sin(index * 0.5) * 100
            ],
            y: [
              Math.cos(index * 0.7) * 80, 
              Math.cos(index * 0.7 + Math.PI) * 80, 
              Math.cos(index * 0.7) * 80
            ],
            scale: [0.8, 1.2, 0.8],
            opacity: [0.1, 0.3, 0.1]
          }}
          transition={{
            duration: 20 + index * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.5
          }}
        >
          <div className="w-full h-full bg-gradient-to-br from-accent-green/6 via-accent-green/2 to-transparent rounded-full" />
        </motion.div>
      ))}

      {/* Subtle particle system */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            "radial-gradient(circle at 20% 80%, rgba(var(--accent-green), 0.03) 0%, transparent 50%)",
            "radial-gradient(circle at 80% 20%, rgba(var(--accent-green), 0.05) 0%, transparent 50%)",
            "radial-gradient(circle at 40% 40%, rgba(var(--accent-green), 0.04) 0%, transparent 50%)",
            "radial-gradient(circle at 20% 80%, rgba(var(--accent-green), 0.03) 0%, transparent 50%)"
          ]
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Animated mesh gradient overlay */}
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          background: [
            "linear-gradient(45deg, rgba(var(--accent-green), 0.02) 0%, transparent 50%, rgba(var(--accent-green), 0.01) 100%)",
            "linear-gradient(135deg, rgba(var(--accent-green), 0.01) 0%, transparent 50%, rgba(var(--accent-green), 0.03) 100%)",
            "linear-gradient(225deg, rgba(var(--accent-green), 0.03) 0%, transparent 50%, rgba(var(--accent-green), 0.01) 100%)",
            "linear-gradient(45deg, rgba(var(--accent-green), 0.02) 0%, transparent 50%, rgba(var(--accent-green), 0.01) 100%)"
          ]
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
};

export default FloatingElements;