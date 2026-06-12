import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, UserPlus, Settings, Save, Mail, Link } from 'lucide-react';
import { z } from 'zod';
import type { ProjectSubject, Participant } from '../types/models';
import { getSubject, updateSubject, getParticipants, addParticipant } from '../services/adminService';

const inviteSchema = z.object({
  name: z.string().min(2, 'שם חייב להכיל לפחות 2 תווים'),
  email: z.string().email('כתובת אימייל לא חוקית'),
  relationship: z.string().min(2, 'קשר חייב להכיל לפחות 2 תווים')
});

export function AdminSettings() {
  const [subject, setSubject] = useState<ProjectSubject | null>(null);
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [newEmail, setNewEmail] = useState('');
  const [newName, setNewName] = useState('');
  const [newRelationship, setNewRelationship] = useState('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSavingSubject, setIsSavingSubject] = useState(false);
  const [isInviting, setIsInviting] = useState(false);

  useEffect(() => {
    Promise.all([getSubject(), getParticipants()])
      .then(([subjectData, participantsData]) => {
        setSubject(subjectData);
        setParticipants(participantsData);
        setError(null);
      })
      .catch(err => {
        console.error(err);
        setError("שגיאה בטעינת הנתונים. אנא נסה שוב.");
      })
      .finally(() => setIsLoading(false));
  }, []);

  const handleSaveSubject = async () => {
    if (!subject) return;
    setIsSavingSubject(true);
    try {
      await updateSubject(subject);
      alert("הגדרות נשמרו בהצלחה!");
    } catch (err) {
      alert("שגיאה בשמירה.");
    } finally {
      setIsSavingSubject(false);
    }
  };

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors({});
    
    const result = inviteSchema.safeParse({ name: newName, email: newEmail, relationship: newRelationship });
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      const errors: Record<string, string> = {};
      if (fieldErrors.name) errors.name = fieldErrors.name[0];
      if (fieldErrors.email) errors.email = fieldErrors.email[0];
      if (fieldErrors.relationship) errors.relationship = fieldErrors.relationship[0];
      setFormErrors(errors);
      return;
    }
    
    setIsInviting(true);
    try {
      const newP = await addParticipant({
        name: newName,
        email: newEmail,
        relationship: newRelationship,
        hasContributed: false,
        avatarColor: 'bg-indigo-500'
      });
      setParticipants([...participants, newP]);
      setNewEmail('');
      setNewName('');
      setNewRelationship('');
    } catch (err) {
      alert("שגיאה בהוספת משתתף.");
    } finally {
      setIsInviting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[var(--color-cream)] py-12 px-4 sm:px-6 flex items-center justify-center">
        <div className="text-[var(--color-espresso)] font-rubik text-2xl animate-pulse">טוען הגדרות...</div>
      </div>
    );
  }

  if (error || !subject) {
    return (
      <div className="min-h-screen bg-[var(--color-cream)] py-12 px-4 sm:px-6 flex items-center justify-center">
        <div className="text-red-500 font-rubik text-xl">{error || 'לא נמצאו נתונים.'}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-cream)] py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center gap-4 border-b border-[var(--color-gold)]/30 pb-6">
          <Settings className="w-8 h-8 text-[var(--color-mid-brown)]" />
          <h1 className="text-3xl font-rubik font-bold text-[var(--color-espresso)]">מרכז ניהול והגדרות</h1>
        </div>

        {/* Project Subject Settings */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/60 backdrop-blur-sm p-6 sm:p-8 rounded-3xl shadow-[var(--color-paper-shadow)] shadow-xl"
        >
          <h2 className="text-2xl font-rubik font-semibold text-[var(--color-espresso)] mb-6 flex items-center gap-3">
            <span className="bg-[var(--color-gold)]/20 p-2 rounded-xl">👑</span>
            הסיפור של מי?
          </h2>
          
          <div className="space-y-4 font-assistant">
            <div>
              <label className="block text-sm font-medium text-[var(--color-soft-espresso)] mb-1">שם הגיבור/ה</label>
              <input 
                type="text" 
                value={subject.name}
                onChange={e => setSubject({...subject, name: e.target.value})}
                className="w-full px-4 py-2 rounded-xl border border-[var(--color-gold)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)] bg-white"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-[var(--color-soft-espresso)] mb-1">טקסט פתיחה / קונטקסט (יופיע לכל הכותבים)</label>
              <textarea 
                rows={3}
                value={subject.contextText}
                onChange={e => setSubject({...subject, contextText: e.target.value})}
                className="w-full px-4 py-2 rounded-xl border border-[var(--color-gold)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)] bg-white resize-none"
              />
            </div>

            <button 
              onClick={handleSaveSubject}
              disabled={isSavingSubject}
              className="flex items-center gap-2 bg-[var(--color-mid-brown)] text-[var(--color-cream)] px-6 py-2 rounded-xl hover:bg-[var(--color-espresso)] transition-colors disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {isSavingSubject ? 'שומר...' : 'שמור הגדרות'}
            </button>
          </div>
        </motion.div>

        {/* Participants Management */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/60 backdrop-blur-sm p-6 sm:p-8 rounded-3xl shadow-[var(--color-paper-shadow)] shadow-xl"
        >
          <h2 className="text-2xl font-rubik font-semibold text-[var(--color-espresso)] mb-6 flex items-center gap-3">
            <Users className="w-6 h-6 text-[var(--color-mid-brown)]" />
            המשתתפים בפרויקט
          </h2>

          <div className="bg-[var(--color-cream)] rounded-2xl p-6 mb-8 border border-[var(--color-gold)]/20">
            <h3 className="text-lg font-rubik font-medium text-[var(--color-espresso)] mb-4 flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-[var(--color-mid-brown)]" />
              הזמנת בן משפחה חדש
            </h3>
            <form onSubmit={handleInvite} className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <input 
                  type="email" 
                  placeholder="כתובת אימייל"
                  className={`w-full px-4 py-2 border ${formErrors.email ? 'border-red-500' : 'border-[var(--color-gold)]/30'} rounded-xl focus:outline-none focus:border-[var(--color-gold)] bg-[#FDFBF7] text-[var(--color-espresso)] font-assistant placeholder-[var(--color-soft-espresso)]`}
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                />
                {formErrors.email && <span className="text-red-500 text-sm mt-1">{formErrors.email}</span>}
              </div>
              <div className="flex-1">
                <input 
                  type="text" 
                  placeholder="שם מלא"
                  className={`w-full px-4 py-2 border ${formErrors.name ? 'border-red-500' : 'border-[var(--color-gold)]/30'} rounded-xl focus:outline-none focus:border-[var(--color-gold)] bg-[#FDFBF7] text-[var(--color-espresso)] font-assistant placeholder-[var(--color-soft-espresso)]`}
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                />
                {formErrors.name && <span className="text-red-500 text-sm mt-1">{formErrors.name}</span>}
              </div>
              <div className="flex-1">
                <input 
                  type="text" 
                  placeholder="קשר (למשל: נכדה)"
                  className={`w-full px-4 py-2 border ${formErrors.relationship ? 'border-red-500' : 'border-[var(--color-gold)]/30'} rounded-xl focus:outline-none focus:border-[var(--color-gold)] bg-[#FDFBF7] text-[var(--color-espresso)] font-assistant placeholder-[var(--color-soft-espresso)]`}
                  value={newRelationship}
                  onChange={(e) => setNewRelationship(e.target.value)}
                />
                {formErrors.relationship && <span className="text-red-500 text-sm mt-1">{formErrors.relationship}</span>}
              </div>
              <button 
                type="submit"
                disabled={isInviting}
                className="flex items-center justify-center gap-2 bg-[var(--color-gold)] text-white px-4 py-2 rounded-xl hover:brightness-110 transition-all font-medium disabled:opacity-50"
              >
                <Mail className="w-4 h-4" />
                {isInviting ? 'שולח...' : 'שלח הזמנה'}
              </button>
            </form>
          </div>

          <div className="space-y-3 font-assistant">
            {participants.map((p) => (
              <div key={p.id} className="flex items-center justify-between p-4 bg-white rounded-2xl border border-[var(--color-gold)]/10 hover:border-[var(--color-gold)]/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full ${p.avatarColor} flex items-center justify-center text-white font-bold`}>
                    {p.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--color-espresso)]">{p.name} <span className="text-sm font-normal text-gray-500">({p.relationship})</span></p>
                    <p className="text-sm text-gray-500">{p.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  {p.hasContributed ? (
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium">כבר כתב/ה! 🎉</span>
                  ) : (
                    <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs rounded-full font-medium">טרם התחיל/ה</span>
                  )}
                  <button className="p-2 text-gray-400 hover:text-[var(--color-mid-brown)] transition-colors" title="העתק קישור אישי (Magic Link)">
                    <Link className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </motion.div>
      </div>
    </div>
  );
}
