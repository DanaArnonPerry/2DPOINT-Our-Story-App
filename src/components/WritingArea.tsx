import { motion } from 'framer-motion';
import { Mic, Check } from 'lucide-react';
import type { Topic } from './MemoryCards';
import { useState, useEffect } from 'react';

interface WritingAreaProps {
  topic: Topic;
  text: string;
  onChange: (text: string) => void;
  onSave: () => void;
  isSaving: boolean;
}

const QUESTION_BANK: Record<string, string[]> = {
  childhood: [
    'איפה גדלת? איזו עיר, איזו שכונה?',
    'איך נראה הבית שגדלת בו?',
    'מה היה הדבר האהוב עליך לעשות כילד?',
    'מי היה החבר הכי טוב שלך?',
    'מה היה הריח שהכי זוכר מהילדות?'
  ],
  family: [
    'במה עבדו ההורים שלך?',
    'איזה זיכרון ילדות יש לך עם אחיך או אחותך?',
    'איזה מאכל מזכיר לך את סבתא?',
    'איזה מנהג משפחתי הכי אהבת?'
  ]
};

export function WritingArea({ topic, text, onChange, onSave, isSaving }: WritingAreaProps) {
  const [wordCount, setWordCount] = useState(0);

  useEffect(() => {
    const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
    setWordCount(words);
  }, [text]);

  const questions = QUESTION_BANK[topic.id] || [
    'מה הזיכרון הראשון שעולה לך?',
    'מי האנשים שהיו איתך ברגע הזה?',
    'איך הרגשת אז?'
  ];

  const handleAddQuestion = (q: string) => {
    const separator = text.trim() !== '' ? '\n\n' : '';
    onChange(text + separator + q + ' ');
  };

  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.8 }}
      className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 pb-24"
    >
      <div className="bg-white border-[1.5px] border-[var(--color-gold)] rounded-2xl overflow-hidden shadow-2xl">
        <div className="bg-[var(--color-linen)] p-5 md:p-6 flex items-center gap-3 border-b border-[var(--color-gold)]/30">
          <div className="flex-1">
            <div className="font-playfair text-lg md:text-xl text-[var(--color-espresso)]">
              ספר לנו על {topic.title}
              <span className="block font-lora text-sm md:text-[0.82rem] text-[var(--color-mid-brown)] italic font-normal mt-1">
                כתוב בחופשיות — כמה או כמה שרוצה
              </span>
            </div>
          </div>
          <div className="font-heebo text-xs md:text-sm text-[var(--color-mid-brown)] bg-[var(--color-cream)] px-3 py-1.5 rounded-full border border-[var(--color-gold)] opacity-80 shrink-0">
            {wordCount} מילים
          </div>
        </div>

        <textarea
          value={text}
          onChange={(e) => onChange(e.target.value)}
          placeholder={topic.prompt + "..."}
          className="w-full min-h-[240px] p-6 md:p-8 font-lora text-lg leading-loose text-[var(--color-espresso)] border-none resize-y focus:outline-none bg-white placeholder:text-[var(--color-gold)] placeholder:italic placeholder:opacity-60"
          dir="rtl"
        />

        <div className="p-5 md:p-6 bg-[var(--color-linen)] border-t border-[var(--color-gold)]/30">
          <div className="font-heebo text-xs font-medium tracking-widest text-[var(--color-mid-brown)] uppercase mb-3">
            שאלות שעשויות לעזור
          </div>
          <div className="flex flex-wrap gap-2">
            {questions.map((q, idx) => (
              <button 
                key={idx}
                onClick={() => handleAddQuestion(q)}
                className="bg-[var(--color-cream)] border border-[var(--color-gold)]/50 text-[var(--color-soft-espresso)] font-lora text-sm italic px-4 py-2 rounded-full cursor-pointer transition-all hover:bg-[var(--color-espresso)] hover:text-[var(--color-gold)] hover:border-[var(--color-espresso)]"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        <div className="p-5 md:p-6 bg-white border-t border-[var(--color-gold)]/20 flex items-center justify-between">
          <button className="flex items-center gap-2 bg-transparent border-[1.5px] border-[var(--color-gold)] text-[var(--color-mid-brown)] font-heebo text-sm font-medium px-5 py-2.5 rounded-full transition-colors hover:bg-[var(--color-linen)]">
            <Mic size={18} />
            הקלטה קולית
          </button>
          
          <button 
            onClick={onSave}
            disabled={isSaving || text.trim().length === 0}
            className="flex items-center gap-2 bg-[var(--color-espresso)] text-[var(--color-gold)] font-heebo text-[0.95rem] font-medium px-7 py-2.5 rounded-full transition-all hover:bg-[var(--color-soft-espresso)] hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none tracking-wide"
          >
            {isSaving ? 'שומר...' : 'שמור'}
            {!isSaving && <Check size={18} />}
          </button>
        </div>
      </div>
    </motion.section>
  );
}
