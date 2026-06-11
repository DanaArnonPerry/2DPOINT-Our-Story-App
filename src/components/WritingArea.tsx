import { motion } from 'framer-motion';
import { Mic, Check } from 'lucide-react';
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
  roots: [
    'מה היו השמות של ההורים שלך ואיפה הם נולדו?',
    'איך נראה הבית שבו נולדת? מה היה בו מיוחד?',
    'האם זכור לך סיפור מעניין על סבא וסבתא שלך?',
    'במה עסקו ההורים שלך לפרנסתם?',
    'אילו שפות דיברו אצלכם בבית?'
  ],
  childhood: [
    'באיזו עיר או שכונה גדלת?',
    'מה היה המשחק שהכי אהבת לשחק כילד/ה?',
    'מי היה החבר הכי טוב שלך ומה עשיתם יחד?',
    'איזה ריח או מאכל מזכיר לך באופן מיידי את הילדות?',
    'האם היה מורה מסוים שהשפיע עליך בבית הספר?'
  ],
  aliyah: [
    'באיזו שנה עלית לארץ ומאיזו מדינה?',
    'איך נראתה הדרך לארץ (באונייה, במטוס, ברגל)?',
    'מה הדבר הראשון שאת/ה זוכר/ת כשהגעת לישראל?',
    'איפה שיכנו אתכם בהתחלה? (מעברה, קיבוץ, עיר)',
    'מה היה הקושי הכי גדול בתהליך הקליטה?'
  ],
  wars: [
    'באיזה מלחמות יצא לך להיות או להילחם?',
    'איפה שירתת בצבא ומה היה התפקיד שלך?',
    'ספר/י על רגע של פחד או רגע של גבורה שאת/ה זוכר/ת משעת חירום.',
    'איך נראו החיים בעורף בזמן מלחמה?',
    'מי מהחברים שלך לשירות נשאר איתך בקשר לאורך השנים?'
  ],
  family: [
    'איך הכרת את בעלך / אשתך?',
    'ספר/י על יום החתונה שלכם.',
    'איך בחרתם את השמות לילדים שלכם?',
    'מה היה הדבר הכי חשוב שהשתדלתם ללמד את הילדים?',
    'איפה גרתם כשהקמתם את המשפחה ואיך נראה הבית?'
  ],
  career: [
    'מה הייתה העבודה הראשונה שלך אי פעם?',
    'במה עבדת לאורך רוב שנות חייך?',
    'האם יש הישג מקצועי שאת/ה ממש גאה בו?',
    'מה היה האתגר הכי גדול שנתקלת בו בעבודה?',
    'אם לא היית עוסק/ת בזה, מה היית רוצה לעשות במקום?'
  ],
  hobbies: [
    'מה את/ה הכי אוהב/ת לעשות בזמן הפנוי שלך?',
    'האם היה לך אוסף מיוחד מתישהו בחיים?',
    'איזה טיול שעשית בארץ או בחו"ל זכור לך במיוחד ולמה?',
    'איזו מוזיקה אהבת לשמוע כשהיית צעיר/ה?',
    'איזה כישרון יש לך שאולי לא כולם במשפחה יודעים עליו?'
  ],
  dreams: [
    'מה החלום שהכי רצית להגשים והאם הגשמת אותו?',
    'איזה משפט או חכמת חיים מלווה אותך תמיד?',
    'מה היית רוצה שהנכדים והנינים יידעו או ילמדו ממך?',
    'על מה את/ה הכי מודה בחיים שלך?',
    'אם היית יכול/ה לחזור לרגע אחד בעבר, לאיזה רגע היית חוזר/ת?'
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

  const questions = QUESTION_BANK[topic.id] || [];

  const handleAddQuestion = (q: string) => {
    const separator = text.trim() !== '' ? '\n\n' : '';
    onChange(text + separator + q + '\n\n');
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
      alert("לא ניתן לגשת למיקרופון. אנא ודא שאישרת גישה בהגדרות הדפדפן.");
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
      className="relative z-10 max-w-4xl mx-auto px-4 md:px-12 pb-24"
    >
      <div className="bg-white border-[1.5px] border-[var(--color-gold)] rounded-3xl overflow-hidden shadow-2xl">
        <div className="bg-[var(--color-linen)] p-6 md:p-8 flex items-center gap-3 border-b border-[var(--color-gold)]/30">
          <div className="flex-1">
            <div className="font-rubik font-bold text-xl md:text-3xl text-[var(--color-espresso)]">
              {topic.title}
              <span className="block font-assistant text-lg md:text-xl text-[var(--color-mid-brown)] font-normal mt-2">
                אפשר להקליד, ואפשר גם פשוט ללחוץ על "הקלטה קולית" ולדבר.
              </span>
            </div>
          </div>
          <div className="font-assistant font-bold text-sm md:text-base text-[var(--color-espresso)] bg-[var(--color-gold)]/30 px-4 py-2 rounded-full border border-[var(--color-gold)] shrink-0">
            {wordCount} מילים
          </div>
        </div>

        <textarea
          value={text}
          onChange={(e) => onChange(e.target.value)}
          placeholder={topic.prompt + "..."}
          className="w-full min-h-[300px] p-6 md:p-8 font-assistant text-2xl md:text-3xl leading-relaxed text-[var(--color-espresso)] border-none resize-y focus:outline-none bg-[#FAFAFA] placeholder:text-[var(--color-gold)] placeholder:opacity-60"
          dir="rtl"
        />

        {audioUrl && !isRecording && (
          <div className="px-6 md:px-8 pb-6 bg-[#FAFAFA]">
            <div className="bg-[var(--color-cream)] border-2 border-[var(--color-gold)] rounded-2xl p-4 flex flex-col md:flex-row items-center gap-4">
              <span className="font-rubik font-bold text-[var(--color-espresso)] whitespace-nowrap">ההקלטה שלך מוכנה:</span>
              <audio controls src={audioUrl} className="w-full h-12" />
              <button 
                onClick={() => setAudioUrl(null)}
                className="text-red-500 hover:text-red-700 font-assistant font-bold text-lg px-4 py-2 bg-red-50 rounded-xl transition-colors"
              >
                מחק הקלטה
              </button>
            </div>
          </div>
        )}

        <div className="p-6 md:p-8 bg-[var(--color-cream)] border-t border-[var(--color-gold)]/30">
          <div className="font-rubik text-lg font-bold text-[var(--color-espresso)] mb-4">
            שאלות שיעזרו לך להיזכר (לחץ כדי להוסיף לטקסט):
          </div>
          <div className="flex flex-col gap-3 font-assistant">
            {questions.map((q, idx) => (
              <button 
                key={idx}
                onClick={() => handleAddQuestion(q)}
                className="text-right bg-white border border-[var(--color-gold)]/50 text-[var(--color-espresso)] text-lg md:text-xl px-5 py-3 rounded-2xl cursor-pointer transition-all hover:bg-[var(--color-linen)] hover:border-[var(--color-gold)] shadow-sm hover:shadow-md"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 md:p-8 bg-[var(--color-linen)] border-t border-[var(--color-gold)]/40 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="w-full md:w-auto">
            {!isRecording ? (
              <button 
                onClick={startRecording}
                className="w-full md:w-auto flex items-center justify-center gap-3 bg-white border-2 border-[var(--color-gold)] text-[var(--color-espresso)] font-rubik font-bold text-xl px-8 py-4 rounded-2xl transition-all hover:bg-gray-50 hover:shadow-lg"
              >
                <Mic size={28} className="text-red-500" />
                הקלטה קולית
              </button>
            ) : (
              <div className="w-full md:w-auto flex items-center justify-between gap-4 bg-red-100 border-2 border-red-300 px-6 py-4 rounded-2xl animate-pulse">
                <div className="flex items-center gap-3">
                  <span className="w-4 h-4 rounded-full bg-red-600 animate-ping"></span>
                  <span className="font-rubik font-bold text-red-700 text-2xl" dir="ltr">
                    {formatTime(recordingTime)}
                  </span>
                </div>
                <button 
                  onClick={stopRecording}
                  className="bg-red-600 text-white px-6 py-2 rounded-xl hover:bg-red-700 transition-colors shadow-md font-rubik font-bold text-lg"
                >
                  עצור הקלטה
                </button>
              </div>
            )}
          </div>
          
          <button 
            onClick={onSave}
            disabled={isSaving || (text.trim().length === 0 && !audioUrl)}
            className="w-full md:w-auto flex items-center justify-center gap-3 bg-[var(--color-espresso)] text-[var(--color-gold)] font-rubik text-xl font-bold px-10 py-4 rounded-2xl transition-all hover:bg-[var(--color-soft-espresso)] hover:shadow-xl disabled:opacity-50 disabled:hover:shadow-none"
          >
            {isSaving ? 'שומר ביומן...' : 'שמור ביומן'}
            {!isSaving && <Check size={24} />}
          </button>
        </div>
      </div>
    </motion.section>
  );
}
