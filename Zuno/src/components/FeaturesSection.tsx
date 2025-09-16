"use client"

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Heart, Zap } from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: Star,
      title: "Mindful Growth",
      description: "Discover your inner potential through guided self-reflection and personalized growth paths.",
    },
    {
      icon: Heart,
      title: "Emotional Wellness",
      description: "Build emotional intelligence and resilience with our science-backed wellness programs.",
    },
    {
      icon: Zap,
      title: "Daily Practices",
      description: "Simple, effective daily practices that fit seamlessly into your lifestyle and routine.",
    },
  ];

  return (
    <section className="py-32 bg-background-secondary relative">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-accent-green font-medium text-sm tracking-wide uppercase mb-4 block">
              Why Choose Zuno
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              Transform your daily life with{" "}
              <span className="text-accent-green">intentional practices</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Join thousands of people who have discovered a more authentic, peaceful, and fulfilling way of living through our holistic approach to personal growth.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="w-16 h-16 bg-accent-green/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-accent-green/20 transition-colors duration-300">
                  <feature.icon className="w-8 h-8 text-accent-green" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Button variant="green" size="lg" className="text-lg px-8 py-6 h-auto group">
              Start Your Journey
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;