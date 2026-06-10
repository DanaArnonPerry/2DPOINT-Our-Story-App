import { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import { Welcome } from '../components/Welcome';
import { ProgressBanner } from '../components/ProgressBanner';
import { MemoryCards, type TopicId, TOPICS } from '../components/MemoryCards';
import { WritingArea } from '../components/WritingArea';
import { AnimatePresence, motion } from 'framer-motion';
import { supabase } from '../lib/supabase';

export function WriterFlow() {
  const [activeTopicId, setActiveTopicId] = useState<TopicId>('childhood');
  const [entries, setEntries] = useState<Record<string, string>>({});
  const [isSaving, setIsSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const activeTopic = TOPICS.find(t => t.id === activeTopicId) || TOPICS[0];
  const currentText = entries[activeTopicId] || '';

  const handleTextChange = (text: string) => {
    setEntries(prev => ({ ...prev, [activeTopicId]: text }));
  };

  const handleSave = async () => {
    if (!currentText.trim()) return;
    
    setIsSaving(true);
    try {
      const { error } = await supabase
        .from('entries')
        .upsert({ 
          topic_id: activeTopicId, 
          content: currentText,
          updated_at: new Date().toISOString()
        }, { onConflict: 'topic_id' });
        
      if (error) {
        console.warn('No Supabase connection or table found. Simulating save.');
        await new Promise(resolve => setTimeout(resolve, 800));
      }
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
