export interface ProjectSubject {
  id: string;
  name: string;
  relationship: string;
  contextText: string;
}

export interface Participant {
  id: string;
  name: string;
  email: string;
  relationship: string;
  hasContributed: boolean;
  avatarColor?: string;
}

export interface MemoryEntry {
  id: string;
  participantId: string;
  content: string;
  audioUrl?: string;
  imageUrl?: string;
  createdAt: string;
  title?: string;
}

export const dummySubject: ProjectSubject = {
  id: "sub_1",
  name: "ויטק וליאורה ארנון",
  relationship: "סבא וסבתא",
  contextText: "ברוכים הבאים ליומן החיים שלנו. כאן נכתוב את כל הזיכרונות שלנו, על השורשים בפולין, העלייה לארץ והמשפחה שהקמנו. נשמח שתקראו בספר הדיגיטלי שלנו.",
};

export interface TreeNode {
  id: string;
  name: string;
  relationship: string;
  imageUrl?: string;
  children?: TreeNode[];
}

export const initialFamilyTree: TreeNode = {
  id: "root_1",
  name: "סבא ויטק",
  relationship: "שורש",
  children: [
    {
      id: "child_1",
      name: "דוב",
      relationship: "בן",
      children: [
        {
          id: "grandchild_1",
          name: "דנה",
          relationship: "נכדה"
        }
      ]
    }
  ]
};

export const dummyParticipants: Participant[] = [
  { id: "p_1", name: "סבא ויטק", email: "vitek@example.com", relationship: "סבא", hasContributed: true, avatarColor: "bg-blue-600" },
  { id: "p_2", name: "סבתא ליאורה", email: "liora@example.com", relationship: "סבתא", hasContributed: true, avatarColor: "bg-rose-500" },
  { id: "p_3", name: "דנה", email: "dana@example.com", relationship: "נכדה", hasContributed: false, avatarColor: "bg-indigo-500" },
];

export const dummyMemories: MemoryEntry[] = [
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
