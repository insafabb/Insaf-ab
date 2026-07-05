import { useState, useEffect } from 'react';
import { 
  Search, 
  Scale, 
  Briefcase, 
  FileText, 
  Flame, 
  Sparkles, 
  ShieldCheck, 
  HelpCircle,
  ThumbsUp,
  Award,
  TrendingUp,
  Info
} from 'lucide-react';

interface HeroProps {
  onNavigate: (tab: string, arg?: string) => void;
  currentUser: any;
  onGoogleSignIn: () => void;
}

const DAILY_LEGAL_FACTS = [
  {
    title: "Zero FIR",
    fact: "Under Section 173 of BNSS, a Zero FIR can be filed in ANY police station across India, regardless of where the incident happened. The police cannot refuse registration."
  },
  {
    title: "Maternity Benefits",
    fact: "All female employees in Indian companies with 10+ staff are legally entitled to 26 weeks of fully paid maternity leave under the Maternity Benefit Amendment Act."
  },
  {
    title: "Defective Products",
    fact: "Under the Consumer Protection Act, 2019, you can claim compensation not just for refunds, but for any injury/loss caused by a defective product or service (Product Liability)."
  },
  {
    title: "Tenant Protections",
    fact: "A landlord cannot arbitrarily cut off essential utilities like electricity or water supply to evict a tenant, even if rent payments are delayed."
  },
  {
    title: "Right to Free Legal Aid",
    fact: "Article 39A of the Indian Constitution mandates the state to provide free legal aid to ensure justice is not denied to any citizen due to economic disability."
  }
];

export default function Hero({ onNavigate, currentUser, onGoogleSignIn }: HeroProps) {
  const [factIdx, setFactIdx] = useState(0);

  useEffect(() => {
    // Pick fact of the day based on day of month
    const day = new Date().getDate();
    setFactIdx(day % DAILY_LEGAL_FACTS.length);
  }, []);

  const featuredCats = [
    { id: 'womens-rights', title: "Women's Rights", desc: "Workplace POSH safety, zero FIR, and equal property rights.", color: 'bg-slate-900/40 border-slate-800/80 hover:border-rose-500/30 text-rose-400', icon: ShieldCheck },
    { id: 'cyber-crime', title: "Cyber Crime", desc: "Digital financial safety, online harassment, and 1930 fraud freezes.", color: 'bg-slate-900/40 border-slate-800/80 hover:border-indigo-500/30 text-indigo-400', icon: Scale },
    { id: 'consumer-rights', title: "Consumer Rights", desc: "Refunds for defective goods, unfair trade disputes.", color: 'bg-slate-900/40 border-slate-800/80 hover:border-emerald-500/30 text-emerald-400', icon: ThumbsUp },
    { id: 'property-law', title: "Property Law", desc: "Land record rules, inheritance, and tenant security caps.", color: 'bg-slate-900/40 border-slate-800/80 hover:border-amber-500/30 text-amber-400', icon: Info }
  ];

  return (
    <div className="relative py-12 md:py-16 space-y-16 overflow-hidden bg-[#030712]">
      {/* Aesthetic glowing ambient backdrops */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none select-none"></div>
      <div className="absolute top-40 left-1/4 w-72 h-72 bg-indigo-600/5 rounded-full blur-3xl pointer-events-none select-none"></div>
      <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none select-none"></div>

      {/* 1. Animated Hero Section */}
      <div className="relative z-10 max-w-6xl mx-auto text-center px-4 space-y-6">
        <div className="inline-flex items-center gap-2 bg-blue-950/60 text-blue-400 text-xs font-semibold px-4.5 py-2 rounded-full border border-blue-800/40 shadow-[0_0_15px_rgba(59,130,246,0.15)]">
          <Scale className="w-4 h-4 text-blue-400" />
          <span>Indian Legal Counsel Desk</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-none">
          Accessible Legal Advice <br />
          <span className="bg-gradient-to-r from-blue-400 via-indigo-200 to-white bg-clip-text text-transparent">
            Democratizing Indian Law
          </span>
        </h1>

        <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          Demystify complex legal procedures, draft agreements instantly, and browse curated legal guides. Empowering Indian citizens with simple legal intelligence.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 max-w-md mx-auto">
          <button
            onClick={() => onNavigate('assistant')}
            className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold py-3.5 px-8 rounded-xl transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.55)] flex items-center justify-center gap-2 group text-sm md:text-base cursor-pointer"
          >
            <Scale className="w-5 h-5 text-white" />
            Consult Legal Desk
            <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </button>

          <button
            onClick={() => onNavigate('lawyers')}
            className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-slate-200 font-bold py-3.5 px-8 rounded-xl border border-slate-800 hover:border-slate-700 transition-all shadow-md flex items-center justify-center gap-2 text-sm md:text-base cursor-pointer"
          >
            <Briefcase className="w-5 h-5 text-slate-400" />
            Find & Contact Lawyers
          </button>
        </div>
      </div>

      {/* 2. Fact of the Day Block (Bento Style) */}
      <div className="relative z-10 max-w-4xl mx-auto px-4">
        <div className="bg-gradient-to-r from-slate-950 via-[#0a1128] to-slate-950 text-white p-6 md:p-8 rounded-3xl border border-blue-900/40 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="absolute top-0 right-0 opacity-[0.03] font-display text-9xl font-black select-none pointer-events-none -mr-10 -mt-10">
            LAW
          </div>
          <div className="space-y-3 relative z-10 flex-1">
            <span className="bg-amber-500/20 text-amber-400 text-[11px] font-bold uppercase px-3 py-1.5 rounded-lg tracking-wider flex items-center gap-1.5 w-fit border border-amber-500/30">
              <Flame className="w-3.5 h-3.5 fill-current" />
              Daily Legal Fact
            </span>
            <h3 className="font-display text-xl font-bold text-white">{DAILY_LEGAL_FACTS[factIdx].title}</h3>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              {DAILY_LEGAL_FACTS[factIdx].fact}
            </p>
          </div>
          <button
            onClick={() => onNavigate('library')}
            className="bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 font-semibold text-xs py-2.5 px-4 rounded-xl border border-blue-500/30 transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            Explore Library
          </button>
        </div>
      </div>

      {/* 3. Featured Legal Categories Grid */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 space-y-6">
        <div className="text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight">
              Featured Law Categories
            </h2>
            <p className="text-slate-400 text-sm mt-1">Select a category below to explore pre-vetted citizen manuals.</p>
          </div>
          <button
            onClick={() => onNavigate('library')}
            className="text-blue-400 hover:text-blue-300 font-bold text-sm shrink-0 flex items-center gap-1.5 cursor-pointer"
          >
            View all categories
            <span>→</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCats.map((cat) => {
            const CatIcon = cat.icon;
            return (
              <div
                key={cat.id}
                onClick={() => onNavigate('library', cat.id)}
                className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between h-48 group hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] hover:scale-[1.02] ${cat.color}`}
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 bg-slate-950 border border-slate-800 rounded-xl shadow-inner flex items-center justify-center text-slate-200 shrink-0 group-hover:scale-105 transition-transform duration-300">
                    <CatIcon className="w-5.5 h-5.5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-white group-hover:text-blue-400 transition-colors duration-300">{cat.title}</h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">{cat.desc}</p>
                  </div>
                </div>
                <div className="text-xs font-bold text-blue-400 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>Learn more</span>
                  <span>→</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Statistics Block */}
      <div className="relative z-10 bg-gradient-to-r from-slate-950 via-[#070b19] to-slate-950 py-12 border-y border-slate-800/80">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-1">
            <p className="text-3xl md:text-4xl font-extrabold text-blue-400 font-display">10,000+</p>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Citizen Inquiries</p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl md:text-4xl font-extrabold text-blue-400 font-display">100%</p>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Secure server proxy</p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl md:text-4xl font-extrabold text-blue-400 font-display">11+</p>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Expert directories</p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl md:text-4xl font-extrabold text-blue-400 font-display">250+</p>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Vetted panel lawyers</p>
          </div>
        </div>
      </div>

      {/* 6. Call to Action panel */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 pb-8">
        <div className="bg-gradient-to-br from-blue-950 via-[#04091a] to-slate-950 text-white rounded-3xl p-8 md:p-12 text-center space-y-6 relative overflow-hidden border border-blue-900/40 shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] opacity-[0.03]"></div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <h3 className="font-display text-3xl font-extrabold bg-gradient-to-r from-white to-blue-300 bg-clip-text text-transparent">Ready to secure your legal position?</h3>
            <p className="text-slate-300 text-sm md:text-base font-medium leading-relaxed">
              Create an account with Insaf-AB in one click using your Google Account to bookmark key rights, save legal drafts to Google Docs, and track your consultation schedules persistently.
            </p>
            {!currentUser && (
              <div className="pt-4">
                <button
                  onClick={onGoogleSignIn}
                  className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold py-3.5 px-8 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 mx-auto text-sm md:text-base cursor-pointer"
                >
                  Sign In with Google
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
