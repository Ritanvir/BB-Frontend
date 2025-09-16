"use client"

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import HeroSlider from "./HeroSlider";

const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 60,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col bg-background overflow-hidden pt-20">
      {/* Main Hero Content */}
      <div className="flex-1 flex items-center justify-center">
        <motion.div 
          className="container mx-auto px-6 lg:px-8 text-center max-w-4xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Category Tag */}
          <motion.div
            variants={itemVariants}
            className="inline-block mb-8"
          >
            <span className="inline-block bg-muted px-6 py-3 rounded-full text-sm font-medium text-muted-foreground uppercase tracking-wider">
              Personal Growth
            </span>
          </motion.div>
          
          {/* Main Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-6xl lg:text-8xl xl:text-9xl font-bold leading-tight text-foreground mb-12"
          >
            <motion.div className="overflow-hidden">
              <motion.div
                initial={{ y: 120 }}
                animate={{ y: 0 }}
                transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
              >
                Feel more
              </motion.div>
            </motion.div>
            <motion.div className="overflow-hidden">
              <motion.div
                initial={{ y: 120 }}
                animate={{ y: 0 }}
                transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
              >
                human every day
              </motion.div>
            </motion.div>
          </motion.h1>
          
          {/* CTA Button */}
          <motion.div
            variants={itemVariants}
            className="mb-16"
          >
            <Button 
              variant="green" 
              size="lg" 
              className="font-medium rounded-full px-8 py-4 text-lg"
            >
              Request demo
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Animated Picture Slider */}
      <HeroSlider />
      
      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <motion.div
          className="text-sm text-muted-foreground mb-4 tracking-wider uppercase font-medium"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Scroll
        </motion.div>
        <motion.div
          className="w-px h-16 bg-gradient-to-b from-accent-green via-accent-green/50 to-transparent relative"
          animate={{
            scaleY: [0.5, 1, 0.5],
            opacity: [0.3, 1, 0.3]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <motion.div
            className="absolute top-0 w-2 h-2 bg-accent-green rounded-full -translate-x-0.5"
            animate={{
              y: [0, 48, 0],
              scale: [1, 0.8, 1],
              opacity: [1, 0.3, 1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;