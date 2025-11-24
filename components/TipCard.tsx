import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Lightbulb } from 'lucide-react';
import { TipCardProps } from '../types';

export const TipCard: React.FC<TipCardProps> = ({ question, answer, index }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`relative rounded-xl border transition-all duration-300 cursor-pointer overflow-hidden
        ${isOpen ? 'bg-stone-800 border-stone-700 text-white shadow-xl scale-[1.02]' : 'bg-white border-stone-200 hover:border-stone-400 text-stone-800 hover:shadow-md'}`}
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="p-6 flex justify-between items-start gap-4">
        <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
                {isOpen && <Lightbulb size={16} className="text-yellow-400" />}
                <h4 className={`font-bold text-lg ${isOpen ? 'text-white' : 'text-stone-800'}`}>
                    {question}
                </h4>
            </div>
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <p className="pt-2 text-stone-300 leading-relaxed border-t border-stone-600 mt-2">
                  {answer}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        <div className={`p-2 rounded-full transition-colors ${isOpen ? 'bg-stone-700' : 'bg-stone-100'}`}>
          {isOpen ? <Minus size={20} className="text-stone-300" /> : <Plus size={20} className="text-stone-500" />}
        </div>
      </div>
      
      {/* "Tap to view" hint if closed */}
      {!isOpen && (
        <div className="absolute bottom-2 right-4 text-xs text-stone-400 italic opacity-60">
          點擊查看提示
        </div>
      )}
    </motion.div>
  );
};