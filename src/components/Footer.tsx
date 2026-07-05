import { Landmark, Shield, AlertCircle, Heart } from 'lucide-react';

interface FooterProps {
  onTabChange: (tab: string) => void;
}

export default function Footer({ onTabChange }: FooterProps) {
  return (
    <footer className="bg-slate-950 text-white mt-16 border-t border-slate-900 relative overflow-hidden shrink-0">
      {/* Background Subtle Radial Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => onTabChange('home')}>
              {/* Logo design emphasizing I and A */}
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-700 to-black p-[1px] shadow-[0_0_15px_rgba(59,130,246,0.3)] relative">
                <div className="w-full h-full rounded-[11px] bg-[#030712] flex items-center justify-center">
                  <span className="font-display font-black text-lg tracking-tight bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">
                    I<span className="text-white text-sm mx-[0.5px] font-light">&</span>A
                  </span>
                </div>
              </div>
              <span className="font-display font-black text-xl tracking-tight text-white select-none">
                Insaf-<span className="bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">AB</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed font-sans">
              An AI-powered legal platform simplifying Indian laws for citizens and connecting users with certified lawyers across major metropolitan areas.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4 font-sans">
            <h4 className="font-semibold text-sm uppercase tracking-wider text-slate-400">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {['home', 'assistant', 'library', 'documents'].map((id) => (
                <li key={id}>
                  <button
                    onClick={() => onTabChange(id)}
                    className="hover:text-white capitalize transition-all cursor-pointer text-left"
                  >
                    {id === 'assistant' ? 'AI Legal Assistant' : id === 'documents' ? 'Document Generator' : id}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources & Info */}
          <div className="space-y-4 font-sans">
            <h4 className="font-semibold text-sm uppercase tracking-wider text-slate-400">Resources</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {['lawyers', 'emergency', 'about', 'contact'].map((id) => (
                <li key={id}>
                  <button
                    onClick={() => onTabChange(id)}
                    className="hover:text-white capitalize transition-all cursor-pointer text-left"
                  >
                    {id === 'lawyers' ? 'Find a Lawyer' : id === 'emergency' ? 'Emergency Help' : id === 'about' ? 'About Us' : 'Contact Us'}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copy rights and footer line */}
        <div className="border-t border-slate-900 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4 font-sans">
          <p>© {new Date().getFullYear()} Insaf-AB. All rights reserved across all States and Union Territories of India.</p>
          <p className="flex items-center gap-1.5">
            Crafted with <Heart className="w-3.5 h-3.5 text-red-500 fill-current" /> in India for public legal empowerment.
          </p>
        </div>
      </div>
    </footer>
  );
}
