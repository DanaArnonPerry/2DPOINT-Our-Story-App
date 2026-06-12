import { supabase } from '../lib/supabase';
import type { MemoryEntry } from '../types/models';

const fallbackMemories: MemoryEntry[] = [
  {
    id: "m_1",
    participantId: "p_1",
    title: "שם המשפחה והשורשים בפולין",
    content: `השם המלא שלי הוא ויטולד מריוש טיטוס, ונולדתי בפולין. בפועל כולם תמיד קראו לי ויטק. עברתתי את שם המשפחה שלי לארנון רק מאוחר יותר, כשהתחתנתי עם אמא שלכם - ליאורה פרידמן. 

השורשים שלנו סבוכים. שם המשפחה של אמא שלי היה פרידמן מצד אבא שלה, וטנבאום מצד אמא שלה. לאחר הנישואים עם טיטוס (אבא שלי), שם המשפחה שלה היה צישבסקי. היה לה גם עוד שם משפחה - מרוביצקה (Mrowietzka). סבתא שלי התחתנה עם יאן מרובצקי שהיה האבא החורג שלה. אבא של סבתא, לעומת זאת, מת בגטו ורשה. אלה היו זמנים קשים שבהם משפחות נקרעו והתחברו מחדש תחת שמות שונים כדי לשרוד.`,
    imageUrl: "https://images.unsplash.com/photo-1548685913-fe6678babe8d?q=80&w=2000&auto=format&fit=crop",
    createdAt: "2023-11-01T10:00:00Z"
  },
  {
    id: "m_2",
    participantId: "p_1",
    title: "גדנסק, ריקודים ורומן פולנסקי",
    content: `סבתא עבדה עם הקהילה היהודית בגדנסק (Gdansk) והייתה מדריכת בלט מוכשרת. אני זוכר שכשהייתי ילד הייתי בחוג הבלט שלה - אפילו הופעתי שם בתפקיד של דבורה! בלט, ריקודים ומוזיקה זה משהו שתמיד היה חזק אצלנו במשפחה, ממש בגנים.

סבתא גם הייתה ידידה של הבמאי רומן פולנסקי. היא גרה ברחוב Ulica Szliska, שזה בדיוק אותו הרחוב שבו צולם אחר כך הסרט המפורסם "הפסנתרן". החיים בגדנסק של אז היו מלאים בתרבות, למרות כל מה שעברנו.`,
    imageUrl: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2000&auto=format&fit=crop",
    createdAt: "2023-11-05T14:30:00Z"
  },
  {
    id: "m_3",
    participantId: "p_1",
    title: "1968: נקודת המפנה והעלייה לארץ",
    content: `במחצית הראשונה של שנות ה-60, הקהילה היהודית הקטנה שנותרה בגדנסק לאחר השואה הייתה חילונית ומבוססת למדי. אולם, נקודת המפנה הדרמטית הגיעה בשנת 1968. 

באותה שנה החל מסע רדיפות אנטישמי ואנטי-ציוני ממשלתי חריף. המצב הזה כפה על רוב חברי הקהילה לוותר על אזרחותם, להתפטר ממשרותיהם ולעזוב את פולין. גם אנחנו עזבנו. עליתי לארץ כשהייתי בן 13, מותיר מאחוריי חיים שלמים בפולין, אבל עם תקווה להתחלה חדשה בישראל.`,
    imageUrl: "https://images.unsplash.com/photo-1532454504179-8ceea4ea00c9?q=80&w=2000&auto=format&fit=crop",
    createdAt: "2023-11-12T09:15:00Z"
  }
];

export const getMemories = async (): Promise<MemoryEntry[]> => {
  try {
    const { data, error } = await supabase.from('memories').select('*').order('created_at', { ascending: true });
    if (error) {
      console.warn('Could not fetch memories, using fallback', error);
      return fallbackMemories;
    }
    return data || [];
  } catch (err) {
    console.error('[getMemories]', err);
    throw err;
  }
};
