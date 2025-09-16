"use client"

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const AIEmotionsSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section 
      ref={ref} 
      className="relative min-h-[100vh] flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #8B4513 0%, #A0522D 25%, #CD853F 50%, #D2691E 75%, #FF6347 100%)'
      }}
    >
      {/* Abstract floating elements */}
      <motion.div
        className="absolute inset-0"
        style={{ y }}
      >
        {/* Floating geometric shapes */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-32 h-32 bg-white/10 rounded-full blur-xl"
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div
          className="absolute top-3/4 right-1/4 w-24 h-24 bg-orange-300/20 rounded-lg blur-lg"
          animate={{
            x: [0, -40, 0],
            y: [0, 20, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.div
          className="absolute top-1/2 right-1/3 w-16 h-16 bg-red-300/30 rounded-full blur-md"
          animate={{
            x: [0, 30, 0],
            y: [0, -50, 0],
            scale: [0.8, 1.4, 0.8],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </motion.div>

      {/* Main content */}
      <motion.div 
        className="container mx-auto px-6 lg:px-8 relative z-20"
        style={{ opacity }}
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Images */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 1 }}
            viewport={{ once: true }}
          >
            {/* Main large image */}
            <motion.div
              className="relative w-80 h-80 rounded-3xl overflow-hidden mx-auto lg:mx-0"
              animate={{
                y: [0, -20, 0],
                rotate: [0, 2, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <img
                src="/src/assets/meditation-scene.jpg"
                alt="Meditation and mindfulness"
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop&auto=format&q=80";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-red-500/30 mix-blend-overlay" />
            </motion.div>

            {/* Floating smaller images */}
            <motion.div
              className="absolute -top-8 -right-8 w-24 h-24 rounded-2xl overflow-hidden"
              animate={{
                y: [0, 15, 0],
                rotate: [0, -5, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
            >
              <img
                src="/src/assets/wellness-portrait-1.jpg"
                alt="Wellness portrait"
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=200&h=200&fit=crop&auto=format&q=80";
                }}
              />
            </motion.div>

            <motion.div
              className="absolute -bottom-12 -left-8 w-32 h-32 rounded-2xl overflow-hidden"
              animate={{
                y: [0, -10, 0],
                rotate: [0, 3, 0],
                scale: [1, 0.95, 1],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
            >
              <img
                src="/src/assets/nature-connection.jpg"
                alt="Nature connection"
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=300&fit=crop&auto=format&q=80";
                }}
              />
            </motion.div>

            {/* Glowing orbs */}
            <motion.div
              className="absolute top-1/4 -left-4 w-16 h-16 bg-orange-400/30 rounded-full blur-xl"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            <motion.div
              className="absolute bottom-1/4 -right-4 w-12 h-12 bg-red-400/40 rounded-full blur-lg"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.4, 0.8, 0.4],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.5
              }}
            />
          </motion.div>

          {/* Right side - Text content */}
          <motion.div
            className="text-center lg:text-left"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
            viewport={{ once: true }}
          >
            {/* Category Tag */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              viewport={{ once: true }}
              className="inline-block mb-8"
            >
              <span className="text-sm font-medium text-white/80 uppercase tracking-wider">
                Personal Growth
              </span>
            </motion.div>
            
            {/* Main Heading */}
            <motion.h2
              className="text-5xl lg:text-7xl font-bold leading-tight text-white mb-8"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1 }}
              viewport={{ once: true }}
            >
              <motion.div className="overflow-hidden">
                <motion.div
                  initial={{ y: 120 }}
                  whileInView={{ y: 0 }}
                  transition={{ delay: 1, duration: 0.8, ease: "easeOut" }}
                  viewport={{ once: true }}
                >
                  AI that understands
                </motion.div>
              </motion.div>
              <motion.div className="overflow-hidden">
                <motion.div
                  initial={{ y: 120 }}
                  whileInView={{ y: 0 }}
                  transition={{ delay: 1.2, duration: 0.8, ease: "easeOut" }}
                  viewport={{ once: true }}
                >
                  your emotions
                </motion.div>
              </motion.div>
            </motion.h2>

            {/* Animated underline */}
            <motion.div
              className="w-32 h-1 bg-white mx-auto lg:mx-0 rounded-full mb-8"
              initial={{ scaleX: 0, opacity: 0 }}
              whileInView={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 1.6, duration: 0.8 }}
              viewport={{ once: true }}
            />

            {/* Description text */}
            <motion.p
              className="text-lg text-white/80 leading-relaxed max-w-md mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.8 }}
              viewport={{ once: true }}
            >
              Experience personalized guidance that adapts to your emotional state, helping you navigate life's challenges with greater awareness and resilience.
            </motion.p>
          </motion.div>
        </div>
      </motion.div>

      {/* Background texture overlay */}
      <div 
        className="absolute inset-0 opacity-20 mix-blend-overlay"
        style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 0%, transparent 50%), 
                           radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 0%, transparent 50%)`
        }}
      />
    </section>
  );
};

export default AIEmotionsSection;