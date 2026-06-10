import { motion } from 'framer-motion';
import { Network, CheckCircle2 } from 'lucide-react';
import { dummySubject, dummyParticipants } from '../lib/dummyData';

export function FamilyTree() {
  return (
    <div className="min-h-screen bg-[var(--color-cream)] py-12 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <Network className="w-12 h-12 text-[var(--color-mid-brown)]" />
          <h1 className="text-4xl font-rubik font-bold text-[var(--color-espresso)]">עץ המשפחה</h1>
          <p className="text-lg font-assistant text-[var(--color-soft-espresso)] max-w-2xl">
            כאן אפשר לראות איך הפסיפס המשפחתי מתחבר יחד. כל משתבצת נצבעת כשהאדם משתף זיכרון על {dummySubject.name}.
          </p>
        </div>

        {/* Tree Container */}
        <div className="bg-white/60 backdrop-blur-sm p-8 sm:p-12 rounded-3xl shadow-[var(--color-paper-shadow)] shadow-xl relative min-h-[500px] flex flex-col items-center justify-center font-assistant">
          
          {/* Subject Node (Center Top) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center mb-16 z-10"
          >
            <div className="w-24 h-24 rounded-full bg-[var(--color-gold)] border-4 border-white shadow-lg flex items-center justify-center text-3xl mb-3">
              👑
            </div>
            <h2 className="text-2xl font-rubik font-bold text-[var(--color-espresso)]">{dummySubject.name}</h2>
            <span className="px-3 py-1 bg-[var(--color-gold)]/20 text-[var(--color-mid-brown)] rounded-full text-sm font-medium mt-2">
              הסיפור שלנו
            </span>
          </motion.div>

          {/* Lines (Simple representation for now) */}
          <div className="absolute top-[160px] w-3/4 h-[2px] bg-[var(--color-gold)]/30 hidden md:block z-0"></div>

          {/* Participants Nodes */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-10 w-full z-10">
            {dummyParticipants.map((p, index) => (
              <motion.div 
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center relative"
              >
                {/* Connector line to top line (Desktop) */}
                <div className="absolute -top-16 left-1/2 w-[2px] h-16 bg-[var(--color-gold)]/30 hidden md:block"></div>

                <div className={`relative w-20 h-20 rounded-2xl shadow-md flex items-center justify-center text-white text-2xl font-bold transition-all duration-500
                  ${p.hasContributed ? p.avatarColor : 'bg-gray-200 text-gray-400 grayscale'}
                `}>
                  {p.name.charAt(0)}
                  
                  {p.hasContributed && (
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-2 -right-2 bg-white rounded-full text-green-500 shadow-sm"
                    >
                      <CheckCircle2 className="w-6 h-6" />
                    </motion.div>
                  )}
                </div>
                
                <h3 className="mt-4 font-bold text-[var(--color-espresso)] text-center">{p.name}</h3>
                <p className="text-sm text-gray-500">{p.relationship}</p>
                
              </motion.div>
            ))}
          </div>
          
        </div>
        
      </div>
    </div>
  );
}
