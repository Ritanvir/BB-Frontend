"use client"

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const HeroSlider = () => {
  const [currentSet, setCurrentSet] = useState(0);

  // Wellness images for the slider
  const imageSlides = [
    [
      "/src/assets/wellness-portrait-1.jpg",
      "/src/assets/blue-abstract.jpg", 
      "/src/assets/meditation-scene.jpg",
      "/src/assets/wellness-portrait-2.jpg",
      "/src/assets/nature-connection.jpg",
      "/src/assets/meditation-yellow.jpg",
      "/src/assets/inner-peace.jpg"
    ],
    [
      "/src/assets/active-lifestyle.jpg",
      "/src/assets/orange-abstract.jpg",
      "/src/assets/daisy-arm.jpg",
      "/src/assets/wellness-portrait-1.jpg",
      "/src/assets/blue-abstract.jpg",
      "/src/assets/meditation-scene.jpg",
      "/src/assets/wellness-portrait-2.jpg"
    ]
  ];

  // Auto-rotate through image sets
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSet((prev) => (prev + 1) % imageSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [imageSlides.length]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const slideVariants = {
    hidden: { 
      opacity: 0, 
      y: 100,
      scale: 0.8
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1
    }
  };

  return (
    <div className="relative w-full h-64 overflow-hidden">
      {/* Animated Picture Grid */}
      <motion.div
        className="flex gap-4 px-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        key={currentSet}
      >
        {imageSlides[currentSet].map((image, index) => (
          <motion.div
            key={`${currentSet}-${index}`}
            variants={slideVariants}
            transition={{
              duration: 0.8,
              ease: [0.25, 0.46, 0.45, 0.94],
              delay: index * 0.1
            }}
            className="relative flex-shrink-0 w-48 h-48 rounded-3xl overflow-hidden group cursor-pointer"
            whileHover={{
              scale: 1.05,
              y: -10,
              transition: { duration: 0.3 }
            }}
          >
            <img
              src={image}
              alt={`Wellness ${index + 1}`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = `https://images.unsplash.com/photo-${1500000000000 + index}?w=400&h=400&fit=crop&auto=format&q=80`;
              }}
            />
            
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Floating animation */}
            <motion.div
              className="absolute inset-0"
              animate={{
                y: [0, -5, 0],
              }}
              transition={{
                duration: 3 + (index * 0.5),
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Scroll animation effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          x: [-20, 20, -20],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        {/* Background floating elements */}
        <div className="absolute top-4 left-1/4 w-8 h-8 bg-accent-green/20 rounded-full blur-sm" />
        <div className="absolute bottom-4 right-1/3 w-6 h-6 bg-primary/20 rounded-full blur-sm" />
        <div className="absolute top-1/2 left-2/3 w-4 h-4 bg-secondary/30 rounded-full blur-sm" />
      </motion.div>

      {/* Progress indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
        {imageSlides.map((_, index) => (
          <motion.div
            key={index}
            className={`w-2 h-2 rounded-full transition-colors duration-300 ${
              index === currentSet ? 'bg-accent-green' : 'bg-muted'
            }`}
            animate={{
              scale: index === currentSet ? 1.2 : 1,
            }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;