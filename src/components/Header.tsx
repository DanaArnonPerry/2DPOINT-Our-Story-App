import { motion } from 'framer-motion';

export function Header() {
  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-[var(--color-espresso)] px-6 md:px-12 py-7 flex items-center justify-between relative z-10"
    >
      <div className="font-playfair text-2xl font-bold text-[var(--color-gold)] tracking-wide">
        הסיפור שלנו
        <span className="block font-heebo text-xs font-light text-[var(--color-gold)] opacity-70 tracking-widest mt-1">
          OUR STORY
        </span>
      </div>
      <div className="flex gap-2">
        <button className="bg-[var(--color-gold)] text-[var(--color-espresso)] font-heebo text-sm px-4 py-1.5 rounded-full transition-all">
          עברית
        </button>
        <button className="bg-transparent border border-[var(--color-gold)]/40 text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[var(--color-espresso)] font-heebo text-sm px-4 py-1.5 rounded-full transition-all">
          English
        </button>
      </div>
    </motion.header>
  );
}
