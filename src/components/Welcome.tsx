import { motion } from 'framer-motion';

export function Welcome() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="relative z-10 text-center px-6 md:px-12 pt-14 pb-9 max-w-3xl mx-auto"
    >
      <div className="font-heebo text-xs font-light tracking-[0.18em] text-[var(--color-mid-brown)] uppercase mb-4">
        הסיפור שלך · YOUR STORY
      </div>
      <h1 className="font-playfair text-4xl md:text-[2.6rem] font-semibold text-[var(--color-espresso)] leading-tight mb-5">
        שלום, אבא
      </h1>
      <p className="font-lora text-[1.1rem] text-[var(--color-soft-espresso)] leading-[1.8] max-w-2xl mx-auto italic">
        כל מה שתכתוב כאן — יישמר לנצח. אין צורך לכתוב בסדר מסוים, אין צורך להיות מושלם.
        פשוט ספר.
      </p>
    </motion.section>
  );
}
