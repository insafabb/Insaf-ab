import { Shield, Users, Target, BookOpen } from 'lucide-react';

export default function AboutUs() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 bg-[#030712] text-slate-100">
      {/* Title */}
      <div className="text-center mb-12">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
          About <span className="text-blue-400">Insaf-AB</span>
        </h1>
        <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto">
          Empowering every Indian citizen with legal literacy and seamless access to qualified justice representation.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
        <div className="space-y-4">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white leading-tight">
            Democratizing Law For 1.4 Billion People
          </h2>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            In India, legal complexity and a lack of quick legal assistance can make seeking justice highly intimidating. Insaf-AB was founded with a clear, singular mission: to make Indian laws accessible, clear, and actionable for everyone.
          </p>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed font-sans">
            By leveraging modern digital technologies alongside direct human expertise, we provide an intuitive platform where citizens can understand their rights, generate valid draft agreements, and consult with pre-vetted legal experts.
          </p>
          <p className="text-blue-400 font-semibold leading-relaxed font-display text-lg">
            "Insaf" is the Urdu/Hindi word for justice, and "AB" stands for "Ab" (Now) — Justice, right now.
          </p>
        </div>
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=400&fit=crop"
            alt="Justice scales representation"
            referrerPolicy="no-referrer"
            className="rounded-2xl shadow-2xl w-full object-cover border border-slate-800/60"
          />
          <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-6 rounded-2xl shadow-2xl hidden md:block max-w-xs border border-blue-500/30">
            <p className="text-2xl font-bold font-display">100%</p>
            <p className="text-xs opacity-90 leading-relaxed mt-1 font-sans">Committed to educational legal literacy and pro-bono accessibility guides.</p>
          </div>
        </div>
      </div>

      {/* Value pillars */}
      <div className="mb-16">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-white text-center mb-12">
          Our Core Principles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800/80 hover:border-blue-500/30 hover:shadow-lg transition-all duration-300 backdrop-blur-xs flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-blue-600/15 text-blue-400 border border-blue-500/20 rounded-xl flex items-center justify-center mb-4 shadow-sm">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-white mb-2">Clarity & Trust</h3>
              <p className="text-slate-400 text-xs leading-relaxed font-sans">
                We translate dense statutory laws into plain, bite-sized terms that everyone can interpret safely.
              </p>
            </div>
          </div>

          <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800/80 hover:border-amber-500/30 hover:shadow-lg transition-all duration-300 backdrop-blur-xs flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-amber-500/15 text-amber-400 border border-amber-500/20 rounded-xl flex items-center justify-center mb-4 shadow-sm">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-white mb-2">Direct Connection</h3>
              <p className="text-slate-400 text-xs leading-relaxed font-sans">
                Bridging the gap between lawyers and clients with transparent reviews, locations, and low consultation fees.
              </p>
            </div>
          </div>

          <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800/80 hover:border-emerald-500/30 hover:shadow-lg transition-all duration-300 backdrop-blur-xs flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 rounded-xl flex items-center justify-center mb-4 shadow-sm">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-white mb-2">Empowering Actions</h3>
              <p className="text-slate-400 text-xs leading-relaxed font-sans">
                Enable instant file exports to Google Docs, FIR drafting tools, and step-by-step reporting guides.
              </p>
            </div>
          </div>

          <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800/80 hover:border-purple-500/30 hover:shadow-lg transition-all duration-300 backdrop-blur-xs flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-purple-500/15 text-purple-400 border border-purple-500/20 rounded-xl flex items-center justify-center mb-4 shadow-sm">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-white mb-2">Constitutional Duty</h3>
              <p className="text-slate-400 text-xs leading-relaxed font-sans">
                Fulfilling the fundamental duty under Article 39A to ensure free legal aid and equality of opportunities.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer message / Disclaimer */}
      <div className="bg-gradient-to-br from-blue-950 via-[#04091a] to-slate-950 text-white p-8 md:p-12 rounded-3xl text-center relative overflow-hidden border border-blue-900/40 shadow-2xl">
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="relative z-10 max-w-3xl mx-auto space-y-4">
          <h3 className="font-display text-2xl md:text-3xl font-bold bg-gradient-to-r from-white to-blue-300 bg-clip-text text-transparent">Educating Citizens, Empowering Justice</h3>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            Insaf-AB is not a law firm and does not directly provide legal representation. Our digital desk offers educational, high-quality guidelines. We strongly encourage users facing critical disputes to verify guidance with our certified, experienced panel of lawyers.
          </p>
        </div>
      </div>
    </div>
  );
}
