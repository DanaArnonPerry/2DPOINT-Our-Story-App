import { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import { Welcome } from '../components/Welcome';
import { ProgressBanner } from '../components/ProgressBanner';
import { MemoryCards } from '../components/MemoryCards';
import { WritingArea } from '../components/WritingArea';
import { AnimatePresence, motion } from 'framer-motion';
import type { TopicId } from '../types/topics';
import { TOPICS } from '../constants/topics';
import { getEntries, upsertEntry } from '../services/entriesService';

export function WriterFlow() {
  const [activeTopicId, setActiveTopicId] = useState<TopicId>('childhood');
  const [entries, setEntries] = useState<Record<string, string>>({});
  
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isSaving, setIsSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    getEntries()
      .then(data => {
        setEntries(data);
        setError(null);
      })
      .catch(err => {
        console.warn('Could not fetch entries, using empty state:', err);
        setEntries({});
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const activeTopic = TOPICS.find(t => t.id === activeTopicId) || TOPICS[0];
  const currentText = entries[activeTopicId] || '';

  const handleTextChange = (text: string) => {
    setEntries(prev => ({ ...prev, [activeTopicId]: text }));
  };

  const handleSave = async () => {
    if (!currentText.trim()) return;
    
    setIsSaving(true);
    try {
      await upsertEntry(activeTopicId, currentText);
      setToastMessage("זה שמור. תודה שסיפרת.");
    } catch (e) {
      console.error(e);
      setToastMessage("שגיאה בשמירה, אנא נסה שוב.");
    } finally {
      setIsSaving(false);
    }
  };


  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const completedCount = Object.values(entries).filter(t => t.trim().length > 10).length;

  if (isLoading) {
    return (
      <div className="min-h-screen relative flex items-center justify-center bg-[#FDFBF7]">
        <div className="text-[var(--color-espresso)] font-rubik text-2xl animate-pulse">
          פותח את היומן...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen relative flex items-center justify-center bg-[#FDFBF7]">
        <div className="text-red-500 font-rubik text-xl">
          שגיאה בטעינת הנתונים. אנא רענן את העמוד.
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      <Header />
      <Welcome />
      <ProgressBanner completedCount={completedCount} />
      <MemoryCards 
        activeTopic={activeTopicId} 
        onSelectTopic={setActiveTopicId} 
      />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTopicId}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.4 }}
        >
          <WritingArea 
            topic={activeTopic}
            text={currentText}
            onChange={handleTextChange}
            onSave={handleSave}
            isSaving={isSaving}
          />
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-8 left-1/2 z-50 bg-[var(--color-espresso)] text-[var(--color-gold)] font-assistant px-8 py-4 rounded-full shadow-2xl whitespace-nowrap"
          >
            ✨ {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
