import { useState } from 'react';
import { Bot, User, Menu, X, Landmark, ShieldAlert, Sparkles, Scale } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  currentUser: any;
  onGoogleSignIn: () => void;
}

export default function Navbar({ currentTab, onTabChange, currentUser, onGoogleSignIn }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'assistant', label: 'Legal Consultant' },
    { id: 'library', label: 'Legal Library' },
    { id: 'documents', label: 'Document Generator' },
    { id: 'lawyers', label: 'Find a Lawyer' },
    { id: 'emergency', label: 'Emergency Help' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact Us' }
  ];

  return (
    <nav className="sticky top-0 z-40 w-full glass border-b border-slate-800/80 shadow-md shrink-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo with bold I and A emphasis */}
          <div className="flex items-center gap-3 cursor-pointer shrink-0 group" onClick={() => onTabChange('home')}>
            <div className="relative w-10 h-10 bg-gradient-to-tr from-blue-700 to-slate-950 border border-blue-500/40 text-white rounded-xl flex items-center justify-center font-display font-black text-xl tracking-tighter shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:border-blue-400/60 transition-all duration-300">
              <span className="text-white relative z-10 font-black">I</span>
              <span className="text-blue-400 absolute font-black translate-x-1.5 translate-y-1 scale-95 opacity-90 group-hover:translate-x-2 transition-all duration-300">A</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-lg leading-none bg-gradient-to-r from-white via-slate-100 to-blue-400 bg-clip-text text-transparent tracking-tight">
                Insaf-<span className="text-blue-400">AB</span>
              </span>
              <span className="text-[9px] text-blue-500 font-bold uppercase tracking-widest leading-none mt-1 font-mono">
                Legal Desk
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  currentTab === item.id
                    ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-xs'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Auth Button Panel */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            {currentUser ? (
              <button
                onClick={() => onTabChange('dashboard')}
                className={`flex items-center gap-2.5 px-4 py-1.5 rounded-xl border text-sm font-semibold transition-all ${
                  currentTab === 'dashboard'
                    ? 'bg-blue-600/25 border-blue-500/30 text-blue-400'
                    : 'bg-slate-900 border-slate-800 hover:bg-slate-800 text-slate-200 shadow-2xs'
                }`}
              >
                {currentUser.photoURL ? (
                  <img
                    src={currentUser.photoURL}
                    alt={currentUser.displayName || 'Profile'}
                    className="w-6 h-6 rounded-full object-cover border border-blue-500/30"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <User className="w-4 h-4 text-slate-400" />
                )}
                <span>Dashboard</span>
              </button>
            ) : (
              <button
                onClick={onGoogleSignIn}
                className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-xl hover:bg-slate-800 shadow-2xs transition-all text-xs font-bold text-slate-200"
              >
                {/* Official Google Icon SVG */}
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 48 48">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                </svg>
                <span>Sign In with Google</span>
              </button>
            )}
          </div>

          {/* Mobile Hamburger Menu Toggle */}
          <div className="lg:hidden flex items-center gap-3 shrink-0">
            {currentUser && (
              <button
                onClick={() => onTabChange('dashboard')}
                className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 relative"
              >
                {currentUser.photoURL ? (
                  <img
                    src={currentUser.photoURL}
                    alt="avatar"
                    className="w-7 h-7 rounded-full object-cover border border-blue-500/30"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <User className="w-5 h-5 text-slate-400" />
                )}
              </button>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-all"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-800/80 bg-slate-950/95 backdrop-blur-md shadow-lg py-4 px-4 space-y-2 animate-in slide-in-from-top-4 duration-200">
          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  currentTab === item.id
                    ? 'bg-blue-600/20 text-blue-400 border border-blue-500/20'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {!currentUser && (
            <div className="pt-4 border-t border-slate-800/80">
              <button
                onClick={() => {
                  onGoogleSignIn();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all font-bold text-sm"
              >
                <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 48 48">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                </svg>
                Sign In with Google
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
