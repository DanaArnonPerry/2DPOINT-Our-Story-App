import { motion } from 'framer-motion';
import { 
  Baby, 
  Users, 
  BookOpen, 
  Building2, 
  Paintbrush, 
  Compass, 
  Heart, 
  Sparkles, 
  Mail 
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export type TopicId = 'childhood' | 'family' | 'school' | 'city' | 'hobbies' | 'work' | 'love' | 'special_moments' | 'letter';

export interface Topic {
  id: TopicId;
  title: string;
  subtitle: string;
  prompt: string;
  icon: React.ElementType;
  status: 'empty' | 'partial' | 'filled';
}

export const TOPICS: Topic[] = [
  { id: 'childhood', title: 'ילדות', subtitle: 'השנים הראשונות', prompt: 'ספר על ילדותך — המקום, הבית, הריחות, החברים', icon: Baby, status: 'filled' },
  { id: 'family', title: 'המשפחה', subtitle: 'הורים, אחים, סבים', prompt: 'ספר על הוריך, אחיך, סביך — מי היו?', icon: Users, status: 'partial' },
  { id: 'school', title: 'בית הספר', subtitle: 'לימודים ורגעים', prompt: 'המורים, החברים, הרגעים שזכורים לך', icon: BookOpen, status: 'filled' },
  { id: 'city', title: 'העיר שלי', subtitle: 'מקום הלידה והצמיחה', prompt: 'איפה גדלת? איך נראתה העיר?', icon: Building2, status: 'empty' },
  { id: 'hobbies', title: 'תחביבים', subtitle: 'מה שאהבת', prompt: 'מה אהבת לעשות? מה גרם לך שמחה?', icon: Paintbrush, status: 'partial' },
  { id: 'work', title: 'עבודה', subtitle: 'מסלול החיים', prompt: 'מה עשית בחיים? מה למדת? מה עבדת?', icon: Compass, status: 'empty' },
  { id: 'love', title: 'אהבה', subtitle: 'הזוגיות והמשפחה שבנית', prompt: 'סיפור הפגישה, הזוגיות, ילדייך', icon: Heart, status: 'empty' },
  { id: 'special_moments', title: 'רגעים מיוחדים', subtitle: 'מה שנחרת בזיכרון', prompt: 'הרגעים הכי חשובים, המפנים, הקסומים', icon: Sparkles, status: 'empty' },
  { id: 'letter', title: 'מה שרציתי לומר', subtitle: 'מילים מהלב', prompt: 'דברים שלא תמיד אמרת — לילדייך, לעצמך', icon: Mail, status: 'empty' },
];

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
      className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 pb-12"
    >
      <div className="font-playfair text-xl text-[var(--color-espresso)] mb-5 flex items-center gap-3 after:content-[''] after:flex-1 after:h-[1px] after:bg-[var(--color-gold)] after:opacity-40">
        הזיכרונות שלך
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
        {TOPICS.map((topic, index) => {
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
                  ? "bg-[#EBF0E8] border-[var(--color-dot-filled)]" 
                  : "bg-[var(--color-card-bg)] border-transparent hover:border-[var(--color-gold)]"
              )}
            >
              {/* Subtle glare effect */}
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
                <div className="font-heebo text-base font-medium text-[var(--color-espresso)] leading-tight mb-1">
                  {topic.title}
                </div>
                <div className="font-lora text-xs text-[var(--color-mid-brown)] italic">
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
