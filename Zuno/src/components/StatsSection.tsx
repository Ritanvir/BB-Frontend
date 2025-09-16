"use client"

import { motion } from "framer-motion";

const StatsSection = () => {
  const stats = [
    {
      number: "50K+",
      label: "Happy Users",
      description: "People transformed their lives",
    },
    {
      number: "95%",
      label: "Success Rate",
      description: "Users report positive changes",
    },
    {
      number: "30+",
      label: "Countries",
      description: "Global community worldwide",
    },
    {
      number: "4.9★",
      label: "User Rating",
      description: "Trusted by our community",
    },
  ];

  return (
    <section className="py-24 bg-accent-green/5 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-accent-green/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent-green/10 rounded-full blur-xl"></div>
      </div>
      
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Trusted by thousands worldwide
          </h2>
          <p className="text-xl text-muted-foreground">
            Join a global community committed to personal growth and wellness
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl lg:text-5xl font-bold text-accent-green mb-2">
                {stat.number}
              </div>
              <div className="text-lg font-semibold text-foreground mb-1">
                {stat.label}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;