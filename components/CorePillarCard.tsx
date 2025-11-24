import React from 'react';
import { motion } from 'framer-motion';
import { CorePillarProps } from '../types';

export const CorePillarCard: React.FC<CorePillarProps> = ({ title, subtitle, description, icon, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="group relative bg-white p-8 rounded-xl shadow-lg border border-stone-100 overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-default"
    >
      {/* Decorative background element */}
      <div className="absolute -right-6 -top-6 w-24 h-24 bg-stone-50 rounded-full group-hover:bg-stone-100 transition-colors duration-300" />
      
      <div className="relative z-10">
        <div className="mb-6 text-stone-700 p-3 bg-stone-50 inline-block rounded-lg group-hover:bg-stone-800 group-hover:text-white transition-colors duration-300">
          {icon}
        </div>
        <h3 className="text-2xl font-bold text-stone-800 mb-2 serif-font group-hover:text-stone-600 transition-colors">
          {title}
        </h3>
        <p className="text-sm font-medium text-stone-500 mb-4 uppercase tracking-widest">
          {subtitle}
        </p>
        <p className="text-stone-600 leading-relaxed group-hover:text-stone-800 transition-colors">
          {description}
        </p>
      </div>
      
      {/* Bottom highlight bar */}
      <div className="absolute bottom-0 left-0 w-0 h-1 bg-stone-800 group-hover:w-full transition-all duration-500 ease-out" />
    </motion.div>
  );
};