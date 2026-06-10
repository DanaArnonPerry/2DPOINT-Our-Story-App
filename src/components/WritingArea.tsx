import { motion } from 'framer-motion';
import { Mic, Square, Check } from 'lucide-react';
import type { Topic } from './MemoryCards';
import { useState, useEffect, useRef } from 'react';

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
  
  // Voice Recording State
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);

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

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          audioChunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);
      
      timerRef.current = window.setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);

    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("לא ניתן לגשת למיקרופון. אנא ודא שאישרת גישה.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.8 }}
      className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 pb-24"
    >
      <div className="bg-white border-[1.5px] border-[var(--color-gold)] rounded-3xl overflow-hidden shadow-2xl">
        <div className="bg-[var(--color-linen)] p-5 md:p-6 flex items-center gap-3 border-b border-[var(--color-gold)]/30">
          <div className="flex-1">
            <div className="font-rubik font-semibold text-lg md:text-xl text-[var(--color-espresso)]">
              ספר לנו על {topic.title}
              <span className="block font-assistant text-sm md:text-[0.85rem] text-[var(--color-mid-brown)] font-normal mt-1">
                כתוב או הקלט בחופשיות — כמה שרק תרצה
              </span>
            </div>
          </div>
          <div className="font-assistant font-medium text-xs md:text-sm text-[var(--color-mid-brown)] bg-[var(--color-cream)] px-3 py-1.5 rounded-full border border-[var(--color-gold)] opacity-80 shrink-0">
            {wordCount} מילים
          </div>
        </div>

        <textarea
          value={text}
          onChange={(e) => onChange(e.target.value)}
          placeholder={topic.prompt + "..."}
          className="w-full min-h-[240px] p-6 md:p-8 font-assistant text-lg md:text-xl leading-loose text-[var(--color-espresso)] border-none resize-y focus:outline-none bg-white placeholder:text-[var(--color-gold)] placeholder:opacity-60"
          dir="rtl"
        />

        {audioUrl && !isRecording && (
          <div className="px-6 pb-4">
            <div className="bg-[var(--color-cream)] border border-[var(--color-gold)]/30 rounded-2xl p-4 flex items-center gap-4">
              <audio controls src={audioUrl} className="w-full h-10" />
              <button 
                onClick={() => setAudioUrl(null)}
                className="text-red-400 hover:text-red-600 font-assistant text-sm"
              >
                מחק
              </button>
            </div>
          </div>
        )}

        <div className="p-5 md:p-6 bg-[var(--color-linen)] border-t border-[var(--color-gold)]/30">
          <div className="font-rubik text-xs font-medium tracking-widest text-[var(--color-mid-brown)] uppercase mb-3">
            שאלות שעשויות לעזור
          </div>
          <div className="flex flex-wrap gap-2 font-assistant">
            {questions.map((q, idx) => (
              <button 
                key={idx}
                onClick={() => handleAddQuestion(q)}
                className="bg-[var(--color-cream)] border border-[var(--color-gold)]/50 text-[var(--color-soft-espresso)] text-sm px-4 py-2 rounded-full cursor-pointer transition-all hover:bg-[var(--color-espresso)] hover:text-[var(--color-gold)] hover:border-[var(--color-espresso)]"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        <div className="p-5 md:p-6 bg-white border-t border-[var(--color-gold)]/20 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {!isRecording ? (
              <button 
                onClick={startRecording}
                className="flex items-center gap-2 bg-transparent border-[1.5px] border-[var(--color-gold)] text-[var(--color-mid-brown)] font-assistant font-bold text-sm px-5 py-2.5 rounded-full transition-colors hover:bg-[var(--color-linen)]"
              >
                <Mic size={18} />
                הקלטה קולית
              </button>
            ) : (
              <div className="flex items-center gap-3 bg-red-50 border-[1.5px] border-red-200 pl-2 pr-5 py-2 rounded-full animate-pulse">
                <span className="w-2 h-2 rounded-full bg-red-500"></span>
                <span className="font-assistant font-bold text-red-600 text-sm w-12 text-center" dir="ltr">
                  {formatTime(recordingTime)}
                </span>
                <button 
                  onClick={stopRecording}
                  className="bg-red-500 text-white p-1.5 rounded-full hover:bg-red-600 transition-colors shadow-sm ml-2"
                >
                  <Square size={14} fill="currentColor" />
                </button>
              </div>
            )}
          </div>
          
          <button 
            onClick={onSave}
            disabled={isSaving || (text.trim().length === 0 && !audioUrl)}
            className="flex items-center gap-2 bg-[var(--color-espresso)] text-[var(--color-gold)] font-rubik text-[0.95rem] font-bold px-7 py-2.5 rounded-full transition-all hover:bg-[var(--color-soft-espresso)] hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none tracking-wide"
          >
            {isSaving ? 'שומר...' : 'שמור'}
            {!isSaving && <Check size={18} />}
          </button>
        </div>
      </div>
    </motion.section>
  );
}
