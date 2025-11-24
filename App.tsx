import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Users, Globe, ChevronDown, Star, ArrowRight, Coffee } from 'lucide-react';

import { ScrollReveal } from './components/ScrollReveal';
import { CorePillarCard } from './components/CorePillarCard';
import { TipCard } from './components/TipCard';
import { Modal } from './components/Modal';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const scrollToContent = () => {
    const element = document.getElementById('intro-section');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 selection:bg-stone-200 selection:text-stone-900">
      
      {/* --- Hero Section --- */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-stone-900 text-white">
        {/* Abstract Background */}
        <div className="absolute inset-0 z-0 opacity-40">
             <img 
                src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=2800&auto=format&fit=crop" 
                alt="Library Background"
                className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-gradient-to-b from-stone-950/50 via-stone-900/80 to-stone-900" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="inline-block py-1 px-3 border border-stone-500 rounded-full text-stone-300 text-sm tracking-widest mb-6 uppercase">
              EST. 2024
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
            className="text-5xl md:text-7xl font-black mb-6 serif-font tracking-tight"
          >
            閱讀人生大學
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="text-xl md:text-2xl text-stone-300 font-light mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            如果人生是一本書，<br className="md:hidden" />你是否讀懂了自己這一章？
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            onClick={scrollToContent}
            className="group flex items-center gap-2 mx-auto text-stone-400 hover:text-white transition-colors duration-300 cursor-pointer"
          >
            <span>翻開序章</span>
            <ChevronDown className="animate-bounce" />
          </motion.button>
        </div>
      </section>

      {/* --- Intro Section --- */}
      <section id="intro-section" className="py-24 px-6 md:px-12 max-w-5xl mx-auto w-full">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row items-center gap-12">
             <div className="md:w-1/2">
                <div className="text-amber-600 font-bold mb-2 flex items-center gap-2">
                    <Coffee size={20} />
                    <span>給親愛的你</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-6 serif-font leading-tight">
                  這是一所沒有圍牆的學校，<br />名為「生活」。
                </h2>
                <div className="space-y-4 text-stone-600 leading-relaxed text-lg">
                  <p>
                    嘿，朋友。我們從小學了很多科目，國文、數學、歷史... 
                    但似乎很少有人教我們：當感到迷惘時該怎麼辦？當與人相處受挫時如何自處？
                  </p>
                  <p>
                    這就是「閱讀人生大學」存在的意義。
                  </p>
                  <p>
                    這裡沒有考試，沒有排名。唯一的作業，就是誠實地面對自己的每一天。
                    準備好重新認識這門課了嗎？
                  </p>
                </div>
             </div>
             <div className="md:w-1/2 relative">
                <div className="absolute -inset-4 border-2 border-stone-200 rounded-2xl -z-10 rotate-2"></div>
                <img 
                    src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1000&auto=format&fit=crop" 
                    alt="Book and Glasses" 
                    className="rounded-xl shadow-xl w-full object-cover h-80"
                />
             </div>
          </div>
        </ScrollReveal>
      </section>

      {/* --- Core Pillars Section --- */}
      <section className="py-24 bg-stone-100 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4 serif-font">
                三大必修學分
              </h2>
              <p className="text-stone-500">點擊或滑過卡片，探索課程核心</p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <CorePillarCard
              icon={<BookOpen size={32} />}
              title="閱讀自己"
              subtitle="Self-Awareness"
              description="這不是自私，而是智慧的開端。學習辨識自己的情緒，理解那些沒說出口的渴望，並原諒不完美的自己。"
              delay={0.1}
            />
            <CorePillarCard
              icon={<Users size={32} />}
              title="閱讀他人"
              subtitle="Empathy"
              description="每個人都是一本難懂的書。不急著評價，試著去讀懂行間的無奈與故事。同理心，是這世界上最強大的翻譯機。"
              delay={0.3}
            />
            <CorePillarCard
              icon={<Globe size={32} />}
              title="閱讀世界"
              subtitle="Perspective"
              description="世界不只有一種標準答案。培養多元的視角，在混亂的資訊中保持清醒，在變動的局勢中找到安身之處。"
              delay={0.5}
            />
          </div>
        </div>
      </section>

      {/* --- Interactive Tips Section --- */}
      <section className="py-24 px-6 md:px-12 max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <div className="inline-block p-3 bg-amber-100 text-amber-800 rounded-full mb-4">
                <Star size={24} fill="currentColor" className="text-amber-500" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-800 serif-font">
              學長姐的深夜筆記
            </h2>
            <p className="text-stone-500 mt-4">那些曾經困擾我們很久的問題，也許答案很簡單。點擊展開看看：</p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TipCard
            index={0}
            question="覺得自己進度落後別人？"
            answer="別拿你的第一章去和別人的第二十章比較。每個人都有自己的時區，你沒有遲到，也沒有早退，你正走在自己的時區裡。"
          />
          <TipCard
            index={1}
            question="害怕做錯選擇怎麼辦？"
            answer="人生沒有所謂「錯誤」的選擇，只有「不同」的風景。所有的彎路，最終都會成為你獨一無二的故事素材。"
          />
          <TipCard
            index={2}
            question="為什麼總是很在意別人的眼光？"
            answer="其實大家都很忙著在意自己。試著把「他們會怎麼看我？」換成「我喜歡現在的自己嗎？」，你會發現世界突然變得寬闊。"
          />
          <TipCard
            index={3}
            question="感覺生活日復一日，沒有意義？"
            answer="意義不是「找」到的，而是「給予」的。試著在平凡的小事中注入一點儀式感，例如早晨的一杯咖啡，或是睡前的一行日記。"
          />
        </div>
      </section>

      {/* --- Footer CTA Section --- */}
      <section className="py-20 bg-stone-900 text-white text-center px-6">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold mb-8 serif-font">
            準備好撰寫下一頁了嗎？
          </h2>
          <p className="text-stone-400 mb-10 max-w-xl mx-auto text-lg">
            人生大學沒有畢業典禮，因為學習是一輩子的事。但每一天，都是新的入學日。
          </p>
          
          <button
            onClick={() => setIsModalOpen(true)}
            className="group relative inline-flex items-center gap-3 bg-white text-stone-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-amber-400 transition-all duration-300 shadow-lg hover:shadow-amber-400/20 transform hover:-translate-y-1"
          >
            <span>我懂了，請給我一句核心提醒</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          
          <div className="mt-12 text-sm text-stone-600">
            &copy; {new Date().getFullYear()} Reading Life University. All rights reserved.
          </div>
        </ScrollReveal>
      </section>

      {/* --- Modal --- */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="核心提醒"
        content="「種一棵樹最好的時間是十年前，其次是現在。」你不需要很厲害才能開始，但你需要開始，才能變得很厲害。今天，就是你人生最年輕的一天，去書寫吧！"
      />
    </div>
  );
};

export default App;