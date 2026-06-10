import { motion } from 'framer-motion';

interface ProgressBannerProps {
  completedCount: number;
}

export function ProgressBanner({ completedCount }: ProgressBannerProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="relative z-10 max-w-3xl mx-auto mb-10 px-6 md:px-12"
    >
      <div className="bg-[var(--color-espresso)] rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="text-[var(--color-gold)] font-lora text-base leading-relaxed flex-1 text-center md:text-right italic">
          <strong className="not-italic font-playfair text-xl md:text-2xl block mb-1 text-white">
            יופי של התחלה
          </strong>
          כבר {completedCount} נושאים מוארים. עוד קצת ויש לנו תמונה שלמה של החיים שלך.
        </div>
        <div className="text-center shrink-0">
          <div className="font-playfair text-5xl font-bold text-white leading-none">
            {completedCount}
          </div>
          <div className="font-heebo text-xs text-[var(--color-gold)] opacity-70 tracking-widest mt-2 uppercase">
            נושאים פתוחים
          </div>
        </div>
      </div>
    </motion.div>
  );
}
