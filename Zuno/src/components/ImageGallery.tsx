"use client"

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
import meditationScene from "@/assets/meditation-scene.jpg";
import wellnessPortrait1 from "@/assets/wellness-portrait-1.jpg";
import wellnessPortrait2 from "@/assets/wellness-portrait-2.jpg";
import activeLifestyle from "@/assets/active-lifestyle.jpg";
import meditationYellow from "@/assets/meditation-yellow.jpg";
import natureConnection from "@/assets/nature-connection.jpg";
import innerPeace from "@/assets/inner-peace.jpg";

const ImageGallery = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-50px" });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], [100, -2400]);
  
  // Gallery images - exact same layout as Zuno template
  const galleryImages = [
    { id: 1, src: activeLifestyle, alt: "Active lifestyle meditation", category: "Movement" },
    { id: 2, src: innerPeace, alt: "Inner peace moment", category: "Mindfulness" },
    { id: 3, src: meditationScene, alt: "Meditation scene", category: "Practice" },
    { id: 4, src: meditationYellow, alt: "Meditation in yellow", category: "Energy" },
    { id: 5, src: natureConnection, alt: "Nature connection", category: "Nature" },
    { id: 6, src: wellnessPortrait1, alt: "Wellness portrait", category: "Wellness" },
    { id: 7, src: wellnessPortrait2, alt: "Wellness portrait 2", category: "Balance" },
    // Extended gallery for continuous scroll
    { id: 8, src: activeLifestyle, alt: "Active lifestyle meditation", category: "Movement" },
    { id: 9, src: innerPeace, alt: "Inner peace moment", category: "Mindfulness" },
    { id: 10, src: meditationScene, alt: "Meditation scene", category: "Practice" },
    { id: 11, src: meditationYellow, alt: "Meditation in yellow", category: "Energy" },
    { id: 12, src: natureConnection, alt: "Nature connection", category: "Nature" },
    { id: 13, src: wellnessPortrait1, alt: "Wellness portrait", category: "Wellness" },
    { id: 14, src: wellnessPortrait2, alt: "Wellness portrait 2", category: "Balance" },
  ];

  return (
    <section 
      ref={containerRef}
      className="py-0 bg-background overflow-hidden relative"
    >      
      <div className="w-full">
        {/* Horizontal Scrolling Gallery - matches Zuno exactly */}
        <motion.div
          style={{ 
            x,
            transformStyle: "preserve-3d"
          }}
          className="flex gap-4 w-max py-16"
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ 
                opacity: 0,
                scale: 0.8,
                rotateY: 45
              }}
              animate={isInView ? { 
                opacity: 1,
                scale: 1,
                rotateY: 0
              } : {}}
              transition={{
                delay: index * 0.05,
                duration: 0.8,
                ease: "easeOut"
              }}
              whileHover={{ 
                scale: 1.02,
                y: -8,
                rotateY: 3,
                transition: { 
                  type: "spring",
                  stiffness: 400,
                  damping: 25
                }
              }}
              className="relative group flex-shrink-0"
              style={{
                width: index % 7 === 0 ? "240px" : 
                       index % 7 === 1 ? "320px" :
                       index % 7 === 2 ? "280px" :
                       index % 7 === 3 ? "300px" :
                       index % 7 === 4 ? "260px" :
                       index % 7 === 5 ? "340px" : "290px",
                height: index % 3 === 0 ? "400px" : 
                        index % 3 === 1 ? "460px" : "380px",
              }}
            >
              <div className="relative w-full h-full overflow-hidden rounded-2xl bg-muted shadow-lg hover:shadow-2xl transition-all duration-500">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Subtle overlay */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                
                {/* Category badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                  className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-foreground/80"
                >
                  {image.category}
                </motion.div>
                
                {/* Shine effect on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 skew-x-12"
                  initial={{ x: "-200%" }}
                  whileHover={{ x: "200%" }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ImageGallery;