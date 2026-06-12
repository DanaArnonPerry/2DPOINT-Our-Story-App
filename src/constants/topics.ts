import { 
  Baby, 
  MapPin, 
  Shield, 
  Heart, 
  Briefcase,
  Paintbrush,
  Sparkles,
  TreePine
} from 'lucide-react';
import type { Topic } from '../types/topics';

export const TOPICS: Topic[] = [
  { id: 'roots', title: 'השורשים שלי', subtitle: 'הבית, ההורים והסבים', prompt: 'ספר על הבית שבו נולדת, על ההורים ועל המשפחה המורחבת', icon: TreePine, status: 'filled' },
  { id: 'childhood', title: 'ילדות ובגרות', subtitle: 'שכונה, חברים ולימודים', prompt: 'איך נראתה הילדות שלך? משחקים, חברים ובית הספר', icon: Baby, status: 'partial' },
  { id: 'aliyah', title: 'עלייה ונדודים', subtitle: 'המסע לישראל', prompt: 'ספר על המסע לארץ, הקשייים וההתרגשות בהתחלה', icon: MapPin, status: 'filled' },
  { id: 'wars', title: 'צבא ומלחמות', subtitle: 'שירות ותקופות משבר', prompt: 'איפה היית במלחמות? חוויות מהשירות הצבאי או האזרחי', icon: Shield, status: 'empty' },
  { id: 'family', title: 'הקמת משפחה', subtitle: 'זוגיות וילדים', prompt: 'איך הכרת את בן/בת הזוג? הולדת הילדים ובניית הבית', icon: Heart, status: 'filled' },
  { id: 'career', title: 'עבודה וקריירה', subtitle: 'מה שעשיתי בחיי', prompt: 'במה עבדת? מה היו ההצלחות והקשיים המקצועיים?', icon: Briefcase, status: 'empty' },
  { id: 'hobbies', title: 'תחביבים ופנאי', subtitle: 'מה שעושה לי טוב', prompt: 'מה אהבת לעשות בזמנך הפנוי? טיולים, יצירה או חברים', icon: Paintbrush, status: 'empty' },
  { id: 'dreams', title: 'תובנות וחלומות', subtitle: 'מסר לדור הבא', prompt: 'איזה מסר היית רוצה להעביר לנכדים ולנינים?', icon: Sparkles, status: 'empty' },
];
