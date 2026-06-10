import { motion } from 'framer-motion';
import { BookOpen, Quote } from 'lucide-react';
import { dummySubject, dummyMemories, dummyParticipants } from '../lib/dummyData';

export function ReaderView() {
  return (
    <div className="min-h-screen bg-[var(--color-cream)] py-12 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <BookOpen className="w-12 h-12 text-[var(--color-mid-brown)]" />
          <h1 className="text-4xl font-rubik font-bold text-[var(--color-espresso)]">ספר הזיכרונות</h1>
          <p className="text-lg font-assistant text-[var(--color-soft-espresso)] max-w-xl">
            קוראים ומתרגשים יחד מהסיפורים והרגעים המיוחדים שאספנו על {dummySubject.name}.
          </p>
        </div>

        {/* Stories */}
        <div className="space-y-8 font-assistant">
          {dummyMemories.map((memory, index) => {
            const author = dummyParticipants.find(p => p.id === memory.participantId);
            
            return (
              <motion.div 
                key={memory.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                className="bg-white p-8 sm:p-10 rounded-[2.5rem] shadow-sm hover:shadow-[var(--color-paper-shadow)] hover:shadow-xl transition-shadow relative overflow-hidden"
              >
                <Quote className="absolute top-6 right-6 w-16 h-16 text-[var(--color-gold)] opacity-10 rotate-180" />
                
                <div className="relative z-10">
                  <p className="text-xl leading-relaxed text-[var(--color-espresso)] whitespace-pre-wrap">
                    "{memory.content}"
                  </p>
                  
                  <div className="mt-8 flex items-center justify-end gap-4 border-t border-gray-100 pt-6">
                    <div className="text-left" dir="ltr">
                      <p className="font-bold font-rubik text-[var(--color-espresso)] text-right" dir="rtl">{author?.name}</p>
                      <p className="text-sm text-gray-400 text-right" dir="rtl">{author?.relationship} • {new Date(memory.createdAt).toLocaleDateString('he-IL')}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-full ${author?.avatarColor || 'bg-gray-300'} flex items-center justify-center text-white text-lg font-bold shadow-md`}>
                      {author?.name.charAt(0)}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
        
      </div>
    </div>
  );
}
