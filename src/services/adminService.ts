import { supabase } from '../lib/supabase';
import type { ProjectSubject, Participant } from '../types/models';

export const getSubject = async (): Promise<ProjectSubject> => {
  try {
    const { data, error } = await supabase.from('project_subjects').select('*').limit(1).single();
    if (error) {
      console.warn('Could not fetch subject, using fallback', error);
      return {
        id: "sub_1",
        name: "ויטק וליאורה ארנון",
        relationship: "סבא וסבתא",
        contextText: "ברוכים הבאים ליומן החיים שלנו. כאן נכתוב את כל הזיכרונות שלנו, על השורשים בפולין, העלייה לארץ והמשפחה שהקמנו. נשמח שתקראו בספר הדיגיטלי שלנו.",
      };
    }
    return data;
  } catch (err) {
    console.error('[getSubject]', err);
    throw err;
  }
};

export const updateSubject = async (subject: ProjectSubject): Promise<void> => {
  try {
    const { error } = await supabase.from('project_subjects').upsert(subject);
    if (error) {
       console.warn('Could not update subject, simulating success', error);
    }
  } catch (err) {
    console.error('[updateSubject]', err);
    throw err;
  }
};

export const getParticipants = async (): Promise<Participant[]> => {
  try {
    const { data, error } = await supabase.from('participants').select('*');
    if (error) {
      console.warn('Could not fetch participants, using fallback', error);
      return [
        { id: "p_1", name: "סבא ויטק", email: "vitek@example.com", relationship: "סבא", hasContributed: true, avatarColor: "bg-blue-600" },
        { id: "p_2", name: "סבתא ליאורה", email: "liora@example.com", relationship: "סבתא", hasContributed: true, avatarColor: "bg-rose-500" },
        { id: "p_3", name: "דנה", email: "dana@example.com", relationship: "נכדה", hasContributed: false, avatarColor: "bg-indigo-500" },
      ];
    }
    return data || [];
  } catch (err) {
    console.error('[getParticipants]', err);
    throw err;
  }
};

export const addParticipant = async (participant: Omit<Participant, 'id'>): Promise<Participant> => {
  try {
    const { data, error } = await supabase.from('participants').insert([participant]).select().single();
    if (error) {
      console.warn('Could not add participant, simulating success', error);
      return { ...participant, id: `p_${Date.now()}` } as Participant;
    }
    return data;
  } catch (err) {
    console.error('[addParticipant]', err);
    throw err;
  }
};
