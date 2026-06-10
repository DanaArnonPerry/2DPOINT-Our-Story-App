import { NavLink } from 'react-router-dom';
import { BookOpen, Network, PenTool, Settings } from 'lucide-react';

export function Navigation() {
  const links = [
    { to: '/write', icon: <PenTool className="w-5 h-5" />, label: 'כתיבה' },
    { to: '/read', icon: <BookOpen className="w-5 h-5" />, label: 'קריאה' },
    { to: '/tree', icon: <Network className="w-5 h-5" />, label: 'עץ משפחה' },
    { to: '/admin', icon: <Settings className="w-5 h-5" />, label: 'הגדרות' },
  ];

  return (
    <nav className="bg-white border-b border-[var(--color-gold)]/30 sticky top-0 z-50 font-assistant shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-center sm:justify-start space-x-reverse space-x-8 h-16">
          {links.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `flex items-center gap-2 px-3 hover:text-[var(--color-mid-brown)] transition-colors border-b-2 ${
                  isActive ? 'border-[var(--color-gold)] text-[var(--color-mid-brown)] font-bold' : 'border-transparent text-gray-500 font-medium'
                }`
              }
            >
              {link.icon}
              <span className="hidden sm:inline">{link.label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
