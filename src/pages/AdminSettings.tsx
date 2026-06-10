import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, UserPlus, Settings, Save, Mail, Link } from 'lucide-react';
import { dummySubject, dummyParticipants } from '../lib/dummyData';

export function AdminSettings() {
  const [subject, setSubject] = useState(dummySubject);
  const [participants, setParticipants] = useState(dummyParticipants);
  const [newEmail, setNewEmail] = useState('');
  const [newName, setNewName] = useState('');
  const [newRelationship, setNewRelationship] = useState('');

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail || !newName) return;
    
    setParticipants([...participants, {
      id: `p_${Date.now()}`,
      name: newName,
      email: newEmail,
      relationship: newRelationship,
      hasContributed: false,
      avatarColor: 'bg-indigo-500'
    }]);
    
    setNewEmail('');
    setNewName('');
    setNewRelationship('');
  };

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

            <button className="flex items-center gap-2 bg-[var(--color-mid-brown)] text-[var(--color-cream)] px-6 py-2 rounded-xl hover:bg-[var(--color-espresso)] transition-colors">
              <Save className="w-4 h-4" />
              שמור הגדרות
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
            <form onSubmit={handleInvite} className="grid grid-cols-1 md:grid-cols-4 gap-4 font-assistant">
              <input 
                type="text" 
                placeholder="שם (למשל: יעל)" 
                value={newName}
                onChange={e => setNewName(e.target.value)}
                className="px-4 py-2 rounded-xl border border-[var(--color-gold)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)] bg-white"
              />
              <input 
                type="text" 
                placeholder="קרבה (למשל: נכדה)" 
                value={newRelationship}
                onChange={e => setNewRelationship(e.target.value)}
                className="px-4 py-2 rounded-xl border border-[var(--color-gold)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)] bg-white"
              />
              <input 
                type="email" 
                placeholder="אימייל לשליחת זימון" 
                value={newEmail}
                onChange={e => setNewEmail(e.target.value)}
                className="px-4 py-2 rounded-xl border border-[var(--color-gold)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)] bg-white"
              />
              <button 
                type="submit"
                className="flex items-center justify-center gap-2 bg-[var(--color-gold)] text-white px-4 py-2 rounded-xl hover:brightness-110 transition-all font-medium"
              >
                <Mail className="w-4 h-4" />
                שלח הזמנה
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
