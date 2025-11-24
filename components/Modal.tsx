import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Quote } from 'lucide-react';
import { ModalProps } from '../types';

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, content }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-stone-900/80 backdrop-blur-sm"
          />
          
          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header decoration */}
            <div className="h-2 w-full bg-gradient-to-r from-stone-700 to-stone-900" />
            
            <div className="p-8 md:p-10 text-center">
              <div className="mx-auto w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center mb-6 text-stone-700">
                <Quote size={24} />
              </div>
              
              <h3 className="text-2xl font-bold text-stone-900 mb-4 serif-font">
                {title}
              </h3>
              
              <p className="text-lg text-stone-600 leading-relaxed mb-8">
                {content}
              </p>
              
              <button
                onClick={onClose}
                className="bg-stone-900 text-white px-8 py-3 rounded-full hover:bg-stone-800 transition-all duration-300 font-medium tracking-wide shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                開始書寫你的篇章
              </button>
            </div>

            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-600 transition-colors"
            >
              <X size={20} />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};