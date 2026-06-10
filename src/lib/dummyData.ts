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
  createdAt: string;
}

export const dummySubject: ProjectSubject = {
  id: "sub_1",
  name: "סבא מאיר",
  relationship: "סבא",
  contextText: "המטרה שלנו היא לאסוף את כל הסיפורים המצחיקים, המרגשים והמיוחדים שיש לכל אחד מאיתנו על סבא מאיר. זה המקום לשתף איך הוא השפיע עלינו ומה אנחנו הכי אוהבים בו.",
};

export const dummyParticipants: Participant[] = [
  { id: "p_1", name: "דנה", email: "dana@example.com", relationship: "נכדה", hasContributed: true, avatarColor: "bg-blue-500" },
  { id: "p_2", name: "רועי", email: "roi@example.com", relationship: "נכד", hasContributed: false, avatarColor: "bg-green-500" },
  { id: "p_3", name: "אמא (מיכל)", email: "michal@example.com", relationship: "בת", hasContributed: true, avatarColor: "bg-purple-500" },
  { id: "p_4", name: "אבא (יוסי)", email: "yossi@example.com", relationship: "חתן", hasContributed: false, avatarColor: "bg-yellow-500" },
  { id: "p_5", name: "דודה שרה", email: "sara@example.com", relationship: "אחות", hasContributed: true, avatarColor: "bg-pink-500" },
];

export const dummyMemories: MemoryEntry[] = [
  {
    id: "m_1",
    participantId: "p_3",
    content: "אני זוכרת שכשהייתי קטנה, סבא תמיד היה לוקח אותנו לקטוף פטל בגינה. הוא היה מספר לנו סיפורים על הילדות שלו באירופה, וכמה פטל היה שם.",
    createdAt: "2023-10-15T10:00:00Z"
  },
  {
    id: "m_2",
    participantId: "p_1",
    content: "סבא תמיד ידע להכין את הפנקייקים הכי טעימים בשבת בבוקר. אין על הפנקייקים שלו בעולם!",
    createdAt: "2023-10-16T14:30:00Z"
  },
  {
    id: "m_3",
    participantId: "p_5",
    content: "כשמאיר ואני היינו קטנים, תמיד שיחקנו מחבואים ביער שליד הבית. הוא תמיד היה מוצא את מקומות המסתור הכי טובים.",
    createdAt: "2023-10-18T09:15:00Z"
  }
];
