import { motion } from "framer-motion";
import daisyArmImage from "@/assets/daisy-arm.jpg";
import blueAbstractImage from "@/assets/blue-abstract.jpg";
import orangeAbstractImage from "@/assets/orange-abstract.jpg";
import brandMockupImage from "@/assets/brand-mockup.jpg";

const PaymentSection = () => {
  return (
    <section className="py-24 px-4 md:px-6 lg:px-8 bg-gradient-to-br from-background via-background/90 to-secondary/20 overflow-hidden relative">
      {/* Animated background elements */}
      <motion.div
        animate={{
          x: [-20, 20, -20],
          y: [-10, 10, -10],
          rotate: [0, 180, 360]
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-primary/10 to-primary-glow/10 rounded-full blur-xl"
      />
      
      <motion.div
        animate={{
          x: [20, -20, 20],
          y: [10, -10, 10],
          rotate: [360, 180, 0]
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute bottom-10 right-10 w-24 h-24 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-full blur-lg"
      />

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Main image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl"
            >
              <motion.img
                initial={{ scale: 1.1 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 1.2 }}
                viewport={{ once: true }}
                src={daisyArmImage}
                alt="Peaceful wellness scene with daisies"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </motion.div>
            
            {/* Enhanced floating decorations */}
            <motion.div
              animate={{
                y: [-15, 15, -15],
                rotate: [0, 10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br from-primary to-primary-glow rounded-full opacity-30"
            />
            
            <motion.div
              animate={{
                y: [10, -10, 10],
                rotate: [0, -15, 0],
                scale: [1, 0.9, 1]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
              className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-secondary to-accent rounded-full opacity-25"
            />
          </motion.div>

          {/* Right side - Content and small images */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Text content */}
            <div className="space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="text-sm font-medium text-muted-foreground uppercase tracking-wider"
              >
                Ready to automate?
              </motion.p>
              
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground"
              >
                Stay on top of your{" "}
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent"
                >
                  recurring payments
                </motion.span>{" "}
                with ease
              </motion.h2>
            </div>

            {/* Small images grid with enhanced animations */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="grid grid-cols-3 gap-4 mt-12"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.08, 
                  rotate: 3,
                  y: -5
                }}
                className="aspect-square rounded-2xl overflow-hidden shadow-lg relative group cursor-pointer"
              >
                <motion.img
                  initial={{ scale: 1.2, opacity: 0.8 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1, delay: 0.8 }}
                  viewport={{ once: true }}
                  src={blueAbstractImage}
                  alt="Blue abstract design"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.08, 
                  rotate: -3,
                  y: -8
                }}
                className="aspect-square rounded-2xl overflow-hidden shadow-lg relative group cursor-pointer"
              >
                <motion.img
                  initial={{ scale: 1.2, opacity: 0.8 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1, delay: 1 }}
                  viewport={{ once: true }}
                  src={orangeAbstractImage}
                  alt="Orange abstract design"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.08, 
                  rotate: 2,
                  y: -3
                }}
                className="aspect-square rounded-2xl overflow-hidden shadow-lg relative group cursor-pointer"
              >
                <motion.img
                  initial={{ scale: 1.2, opacity: 0.8 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1, delay: 1.2 }}
                  viewport={{ once: true }}
                  src={brandMockupImage}
                  alt="Brand mockup"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PaymentSection;