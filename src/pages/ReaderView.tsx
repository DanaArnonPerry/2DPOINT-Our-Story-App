import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ChevronRight, ChevronLeft, Calendar } from 'lucide-react';
import type { MemoryEntry, ProjectSubject, Participant } from '../types/models';
import { getSubject, getParticipants } from '../services/adminService';
import { getMemories } from '../services/readerService';

export function ReaderView() {
  const [currentPage, setCurrentPage] = useState(0);
  const [subject, setSubject] = useState<ProjectSubject | null>(null);
  const [memories, setMemories] = useState<MemoryEntry[]>([]);
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([getSubject(), getMemories(), getParticipants()])
      .then(([sub, mems, parts]) => {
        setSubject(sub);
        setMemories(mems);
        setParticipants(parts);
      })
      .catch(err => {
        console.error(err);
        setError("שגיאה בטעינת הספר.");
      })
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[var(--color-cream)] flex items-center justify-center">
        <div className="text-[var(--color-espresso)] font-rubik text-2xl animate-pulse">פותח את הספר...</div>
      </div>
    );
  }

  if (error || !subject) {
    return (
      <div className="min-h-screen bg-[var(--color-cream)] flex items-center justify-center">
        <div className="text-red-500 font-rubik text-xl">{error || 'לא נמצאו נתונים.'}</div>
      </div>
    );
  }

  const pages = [
    { isCover: true },
    ...memories
  ];

  const handleNext = () => {
    if (currentPage < pages.length - 1) setCurrentPage(prev => prev + 1);
  };

  const handlePrev = () => {
    if (currentPage > 0) setCurrentPage(prev => prev - 1);
  };

  const currentMemory = pages[currentPage] as MemoryEntry & { isCover?: boolean };
  const author = currentMemory.participantId 
    ? participants.find(p => p.id === currentMemory.participantId)
    : null;

  return (
    <div className="min-h-screen bg-[var(--color-cream)] py-8 md:py-16 px-4 sm:px-6 flex flex-col items-center">
      
      {/* Header */}
      <div className="flex flex-col items-center text-center space-y-4 mb-8 md:mb-12">
        <BookOpen className="w-10 h-10 md:w-14 md:h-14 text-[var(--color-mid-brown)]" />
        <h1 className="text-3xl md:text-5xl font-rubik font-bold text-[var(--color-espresso)]">ספר החיים</h1>
        <p className="text-xl font-assistant text-[var(--color-soft-espresso)]">
          של {subject.name}
        </p>
      </div>

      {/* Book Container */}
      <div className="relative w-full max-w-4xl h-[75vh] md:h-[600px] perspective-[2000px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ rotateY: -90, opacity: 0, originX: 1 }}
            animate={{ rotateY: 0, opacity: 1, originX: 1 }}
            exit={{ rotateY: 90, opacity: 0, originX: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="absolute inset-0 bg-[#Fdfbf7] rounded-l-3xl rounded-r-xl shadow-2xl overflow-hidden border border-[var(--color-gold)]/40 flex flex-col"
            style={{
              boxShadow: "inset 20px 0 50px rgba(0,0,0,0.05), 10px 10px 30px rgba(61,43,31,0.15)",
              borderRight: "4px solid #8B6F47"
            }}
          >
            {currentMemory.isCover ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 bg-[var(--color-espresso)] text-[var(--color-cream)] text-center border-8 border-[var(--color-gold)] m-4 rounded-xl">
                <BookOpen className="w-20 h-20 text-[var(--color-gold)] mb-8" />
                <h1 className="text-5xl md:text-7xl font-rubik font-bold mb-6 text-[var(--color-gold)]">ספר החיים</h1>
                <h2 className="text-3xl md:text-4xl font-assistant">{subject.name}</h2>
                <div className="mt-16 w-32 h-1 bg-[var(--color-gold)]/50 rounded-full"></div>
                <p className="mt-8 text-xl font-assistant opacity-80">לדפדף, להיזכר, ולהתרגש.</p>
              </div>
            ) : (
              <div className="flex-1 flex flex-col h-full overflow-y-auto p-6 md:p-12 font-assistant">
                
                {/* Page Date & Author */}
                <div className="flex items-center justify-between border-b-2 border-[var(--color-gold)]/30 pb-4 mb-8">
                  <div className="flex items-center gap-3 text-[var(--color-mid-brown)]">
                    <Calendar className="w-6 h-6" />
                    <span className="text-xl font-bold font-rubik" dir="ltr">
                      {new Date(currentMemory.createdAt).toLocaleDateString('he-IL')}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xl font-bold text-[var(--color-espresso)]">{author?.name}</span>
                    <div className={`w-10 h-10 rounded-full ${author?.avatarColor || 'bg-gray-300'} flex items-center justify-center text-white font-bold shadow-md`}>
                      {author?.name.charAt(0)}
                    </div>
                  </div>
                </div>

                {/* Title */}
                {currentMemory.title && (
                  <h2 className="text-3xl md:text-4xl font-rubik font-bold text-[var(--color-espresso)] mb-8">
                    {currentMemory.title}
                  </h2>
                )}

                {/* Content - Large, Readable Text */}
                <div className="prose prose-lg md:prose-2xl max-w-none text-[var(--color-espresso)] leading-loose whitespace-pre-wrap flex-1">
                  {currentMemory.content}
                </div>

                {/* Image (if exists) */}
                {currentMemory.imageUrl && (
                  <div className="mt-8 mb-4">
                    <div className="relative p-3 bg-white shadow-lg rounded-sm transform rotate-1 hover:rotate-0 transition-transform">
                      <img 
                        src={currentMemory.imageUrl} 
                        alt="זיכרון" 
                        className="w-full h-auto max-h-[300px] object-cover rounded-sm sepia-[0.2]"
                      />
                    </div>
                  </div>
                )}
                
                {/* Page Number */}
                <div className="mt-8 text-center text-[var(--color-gold)] font-rubik text-xl">
                  - {currentPage} -
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Controls (Absolute) */}
        <div className="absolute top-1/2 -translate-y-1/2 left-[-20px] md:left-[-60px] z-50">
          <button 
            onClick={handleNext}
            disabled={currentPage === pages.length - 1}
            className="bg-[var(--color-espresso)] text-[var(--color-gold)] p-4 rounded-full shadow-xl hover:bg-[var(--color-mid-brown)] hover:scale-110 transition-all disabled:opacity-30 disabled:hover:scale-100"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
        </div>
        
        <div className="absolute top-1/2 -translate-y-1/2 right-[-20px] md:right-[-60px] z-50">
          <button 
            onClick={handlePrev}
            disabled={currentPage === 0}
            className="bg-[var(--color-espresso)] text-[var(--color-gold)] p-4 rounded-full shadow-xl hover:bg-[var(--color-mid-brown)] hover:scale-110 transition-all disabled:opacity-30 disabled:hover:scale-100"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        </div>
      </div>

      {/* Bottom Progress Hint */}
      <div className="mt-12 text-[var(--color-mid-brown)] font-assistant text-xl font-medium">
        עמוד {currentPage} מתוך {pages.length - 1}
      </div>

    </div>
  );
}
