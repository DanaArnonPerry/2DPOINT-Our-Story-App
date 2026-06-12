/* eslint-disable react-refresh/only-export-components */
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { TopicId } from '../types/topics';
import { TOPICS } from '../constants/topics';

interface MemoryCardsProps {
  activeTopic: TopicId;
  onSelectTopic: (id: TopicId) => void;
}

export function MemoryCards({ activeTopic, onSelectTopic }: MemoryCardsProps) {
  return (
    <motion.section 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.6 }}
      className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 pb-12"
    >
      <div className="font-rubik font-bold text-2xl text-[var(--color-espresso)] mb-6 flex items-center gap-3 after:content-[''] after:flex-1 after:h-[1px] after:bg-[var(--color-gold)] after:opacity-40">
        ספר החיים שלך
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {TOPICS.map((topic) => {
          const isActive = topic.id === activeTopic;
          const Icon = topic.icon;
          
          return (
            <motion.button
              key={topic.id}
              whileHover={{ y: -4, boxShadow: '0 8px 24px var(--color-paper-shadow)' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectTopic(topic.id)}
              className={twMerge(
                "relative overflow-hidden text-right rounded-2xl p-5 cursor-pointer transition-colors duration-300 border-2",
                isActive 
                  ? "bg-[#EBF0E8] border-[var(--color-dot-filled)] shadow-md" 
                  : "bg-[var(--color-card-bg)] border-transparent hover:border-[var(--color-gold)]"
              )}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none" />
              
              <div className="flex items-center justify-between mb-4 relative z-10">
                <div className="w-8 h-8 shrink-0 flex items-center justify-center">
                  <Icon 
                    strokeWidth={1.5} 
                    className={clsx(
                      "w-full h-full transition-colors duration-300",
                      isActive ? "text-[var(--color-espresso)]" : "text-[var(--color-mid-brown)]"
                    )} 
                  />
                </div>
                <div 
                  className={clsx(
                    "w-3.5 h-3.5 rounded-full shrink-0 transition-all duration-400",
                    topic.status === 'empty' && "bg-[var(--color-dot-empty)] border-2 border-[var(--color-mid-brown)]/20",
                    topic.status === 'partial' && "bg-[var(--color-dot-partial)] ring-4 ring-[var(--color-gold)]/20",
                    topic.status === 'filled' && "bg-[var(--color-dot-filled)] ring-4 ring-[var(--color-dot-filled)]/25"
                  )}
                />
              </div>
              
              <div className="relative z-10">
                <div className="font-rubik font-semibold text-base text-[var(--color-espresso)] leading-tight mb-1">
                  {topic.title}
                </div>
                <div className="font-assistant text-xs text-[var(--color-mid-brown)]">
                  {topic.subtitle}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
      
      <div className="text-center text-[var(--color-gold)] text-xl opacity-60 tracking-[0.5em] mb-8">
        · · ·
      </div>
    </motion.section>
  );
}
