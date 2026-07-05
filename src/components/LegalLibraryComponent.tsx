import { useState, useEffect } from 'react';
import { LIBRARY_CATEGORIES } from '../data/library';
import { toggleBookmark, getUserProgress } from '../firebase';
import { 
  ShoppingBag, 
  ShieldAlert, 
  UserCheck, 
  Baby, 
  Home as HomeIcon, 
  Heart, 
  Briefcase, 
  Car, 
  BookOpen, 
  Landmark, 
  Bookmark,
  ChevronDown,
  ChevronUp,
  Search,
  BookMarked,
  Info,
  Clock,
  FileText
} from 'lucide-react';

const ICON_MAP: Record<string, any> = {
  ShoppingBag,
  ShieldAlert,
  UserCheck,
  Baby,
  Home: HomeIcon,
  Heart,
  Briefcase,
  Car,
  BookOpen,
  Landmark
};

interface LegalLibraryProps {
  currentUser: any;
  onBookmarkChanged?: () => void;
  activeCategoryId?: string | null;
}

export default function LegalLibraryComponent({ currentUser, onBookmarkChanged, activeCategoryId }: LegalLibraryProps) {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('consumer-rights');
  const [expandedFaqIdx, setExpandedFaqIdx] = useState<number | null>(null);
  const [expandedArticleIdx, setExpandedArticleIdx] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [bookmarkLoading, setBookmarkLoading] = useState<boolean>(false);

  // Sync state if active category is passed from parent (e.g. clicking on featured category card on home)
  useEffect(() => {
    if (activeCategoryId) {
      setSelectedCategoryId(activeCategoryId);
    }
  }, [activeCategoryId]);

  // Load user bookmarks initially
  useEffect(() => {
    if (currentUser) {
      getUserProgress(currentUser.uid).then(progress => {
        setBookmarks(progress.bookmarkedArticles || []);
      });
    } else {
      setBookmarks([]);
    }
  }, [currentUser]);

  const selectedCategory = LIBRARY_CATEGORIES.find(c => c.id === selectedCategoryId) || LIBRARY_CATEGORIES[0];
  const SelectedIcon = ICON_MAP[selectedCategory.iconName] || BookOpen;

  // Search filter
  const filteredCategories = LIBRARY_CATEGORIES.filter(cat => 
    cat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cat.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleBookmarkToggle = async (e: React.MouseEvent, catId: string) => {
    e.stopPropagation();
    if (!currentUser) {
      alert('Please Sign In using Google to save legal bookmarks and track your learning progress!');
      return;
    }
    
    setBookmarkLoading(true);
    try {
      const updatedBookmarks = await toggleBookmark(currentUser.uid, catId);
      setBookmarks(updatedBookmarks);
      if (onBookmarkChanged) onBookmarkChanged();
    } catch (e) {
      console.error(e);
    } finally {
      setBookmarkLoading(false);
    }
  };

  const isBookmarked = (catId: string) => bookmarks.includes(catId);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 bg-[#030712] text-slate-100">
      {/* Page header */}
      <div className="text-center mb-12">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
          Indian Legal <span className="text-blue-400">Library</span>
        </h1>
        <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto">
          Explore simplified guides on citizen rights, traffic laws, cybercrime safety, tenant protections, and constitutional fundamentals.
        </p>

        {/* Search Bar */}
        <div className="mt-8 max-w-md mx-auto relative font-sans">
          <input
            type="text"
            placeholder="Search rights, laws, or topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 bg-slate-900 border border-slate-800 rounded-2xl shadow-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400 text-slate-100 placeholder-slate-500 transition-all"
          />
          <Search className="absolute left-4 top-4.5 w-4 h-4 text-slate-500" />
        </div>
      </div>

      {/* Main split grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Category List */}
        <div className="lg:col-span-4 space-y-2.5 max-h-[600px] overflow-y-auto pr-2">
          <h3 className="font-display font-semibold text-slate-400 text-xs uppercase tracking-wider mb-3 px-2">
            Categories
          </h3>
          {filteredCategories.length > 0 ? (
            filteredCategories.map((cat) => {
              const CatIcon = ICON_MAP[cat.iconName] || BookOpen;
              const isSelected = cat.id === selectedCategoryId;
              const bookmarked = isBookmarked(cat.id);
              
              return (
                <div
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategoryId(cat.id);
                    setExpandedFaqIdx(null);
                    setExpandedArticleIdx(null);
                  }}
                  className={`w-full text-left p-4 rounded-xl border flex items-center justify-between group transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-blue-600/20 border-blue-500/40 shadow-md text-blue-400'
                      : 'bg-slate-900/60 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/90 text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border transition-all ${
                      isSelected 
                        ? 'bg-blue-600 border-blue-500/30 text-white' 
                        : 'bg-slate-950 border-slate-800 text-slate-400 group-hover:bg-blue-600/20 group-hover:text-blue-400 group-hover:border-blue-500/30'
                    }`}>
                      <CatIcon className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-white group-hover:text-blue-400 transition-colors">{cat.title}</h4>
                      <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{cat.description}</p>
                    </div>
                  </div>

                  <button
                    onClick={(e) => handleBookmarkToggle(e, cat.id)}
                    className={`p-1.5 rounded-md hover:bg-slate-800 transition-all shrink-0 cursor-pointer ${
                      bookmarked ? 'text-amber-400' : 'text-slate-600 hover:text-slate-400'
                    }`}
                    title={bookmarked ? 'Remove bookmark' : 'Bookmark article'}
                  >
                    <Bookmark className="w-4 h-4 fill-current" />
                  </button>
                </div>
              );
            })
          ) : (
            <div className="text-center py-10 bg-slate-900 border border-slate-800 rounded-xl">
              <p className="text-slate-400 text-sm">No categories match your search.</p>
            </div>
          )}
        </div>

        {/* Selected Category Content View */}
        <div className="lg:col-span-8 bg-slate-900/40 p-6 md:p-8 rounded-2xl border border-slate-800/80 shadow-2xl space-y-8 backdrop-blur-xs">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-600/15 border border-blue-500/20 text-blue-400 rounded-xl flex items-center justify-center shrink-0">
                <SelectedIcon className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-white">{selectedCategory.title}</h2>
                <p className="text-sm text-slate-400 mt-1">{selectedCategory.description}</p>
              </div>
            </div>

            <button
              onClick={(e) => handleBookmarkToggle(e, selectedCategory.id)}
              disabled={bookmarkLoading}
              className={`w-full sm:w-auto px-4 py-2 rounded-xl text-sm font-semibold border flex items-center justify-center gap-2 transition-all cursor-pointer ${
                isBookmarked(selectedCategory.id)
                  ? 'bg-amber-500/20 border-amber-500/30 text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.15)]'
                  : 'bg-slate-950 border-slate-800 hover:bg-slate-900 text-slate-300'
              }`}
            >
              <BookMarked className={`w-4 h-4 ${isBookmarked(selectedCategory.id) ? 'fill-current' : ''}`} />
              <span>{isBookmarked(selectedCategory.id) ? 'Bookmarked' : 'Bookmark to Dashboard'}</span>
            </button>
          </div>

          {/* Citizen Rights */}
          <div>
            <h3 className="font-display font-bold text-white text-lg mb-4 flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.6)]"></span>
              Your Citizen Rights
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(selectedCategory.rights || []).map((right, idx) => (
                <div key={idx} className="p-4 bg-slate-900/60 rounded-xl border border-slate-800/80 flex items-start gap-3 hover:border-slate-700 transition-colors">
                  <span className="w-5 h-5 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-full flex items-center justify-center shrink-0 text-xs font-bold font-mono mt-0.5">
                    ✓
                  </span>
                  <p className="text-sm text-slate-300 leading-relaxed font-medium">{right}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Governing Laws & Acts */}
          {selectedCategory.laws && selectedCategory.laws.length > 0 && (
            <div>
              <h3 className="font-display font-bold text-white text-lg mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.6)]"></span>
                Governing Indian Laws & Acts
              </h3>
              <div className="space-y-4">
                {(selectedCategory.laws || []).map((law, idx) => (
                  <div key={idx} className="p-5 bg-blue-950/20 rounded-xl border border-blue-900/40 flex flex-col md:flex-row md:items-start gap-4">
                    <div className="px-3 py-1.5 bg-blue-600 border border-blue-500/30 text-white rounded-lg text-xs font-bold uppercase font-mono self-start tracking-wider">
                      {law.section}
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="font-bold text-sm text-white font-display">{law.actName}</h4>
                      <p className="text-sm text-slate-300 leading-relaxed">{law.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Detailed Legal Articles */}
          {selectedCategory.articles && selectedCategory.articles.length > 0 && (
            <div>
              <h3 className="font-display font-bold text-white text-lg mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.6)]"></span>
                Detailed Legal Articles & Analysis
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {(selectedCategory.articles || []).map((article, idx) => {
                  const isExpanded = expandedArticleIdx === idx;
                  return (
                    <div key={idx} className="bg-slate-900/60 rounded-xl border border-slate-800/80 p-5 hover:border-slate-700 hover:shadow-lg transition-all space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-blue-400" />
                          <h4 className="font-bold text-sm md:text-base text-white font-display">{article.title}</h4>
                        </div>
                        {article.readTime && (
                          <div className="flex items-center gap-1.5 text-slate-400 text-xs font-mono">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{article.readTime}</span>
                          </div>
                        )}
                      </div>
                      
                      <div className={`text-sm text-slate-300 leading-relaxed transition-all ${isExpanded ? '' : 'line-clamp-3'}`}>
                        {article.content}
                      </div>

                      <button
                        onClick={() => setExpandedArticleIdx(isExpanded ? null : idx)}
                        className="text-xs font-bold text-blue-400 hover:text-blue-300 hover:underline transition-all flex items-center gap-1 cursor-pointer pt-1"
                      >
                        {isExpanded ? 'Show Less' : 'Read Full Article'}
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* FAQs Accordion */}
          <div>
            <h3 className="font-display font-bold text-white text-lg mb-4 flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.6)]"></span>
              Frequently Asked Questions (FAQs)
            </h3>
            <div className="space-y-2">
              {(selectedCategory.faqs || []).map((faq, idx) => {
                const isExpanded = expandedFaqIdx === idx;
                return (
                  <div key={idx} className="border border-slate-800/80 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setExpandedFaqIdx(isExpanded ? null : idx)}
                      className="w-full text-left p-4 bg-slate-900/40 hover:bg-slate-900/80 flex items-center justify-between font-semibold text-sm md:text-base text-white transition-all cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      {isExpanded ? <ChevronUp className="w-4 h-4 text-blue-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                    </button>
                    {isExpanded && (
                      <div className="p-4 border-t border-slate-800/80 bg-slate-950/60 text-sm text-slate-300 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Practical Tips */}
          <div className="bg-amber-500/10 p-6 rounded-xl border border-amber-500/25 shadow-md">
            <h3 className="font-display font-bold text-amber-400 text-base mb-3 flex items-center gap-2">
              <span className="w-2 h-2 bg-amber-400 rounded-full"></span>
              Practical Action Tips
            </h3>
            <ul className="space-y-2.5">
              {(selectedCategory.tips || []).map((tip, idx) => (
                <li key={idx} className="flex gap-3 items-start text-sm text-amber-300/90">
                  <span className="text-amber-500 text-base shrink-0 mt-0.5">•</span>
                  <span className="leading-relaxed font-medium">{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Government Resources & Portals */}
          <div>
            <h3 className="font-display font-bold text-white text-lg mb-3 flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.6)]"></span>
              Official Portals & Contacts
            </h3>
            <div className="space-y-2">
              {(selectedCategory.resources || []).map((res, idx) => (
                <div key={idx} className="p-3.5 bg-slate-900 border border-slate-800/80 rounded-lg flex items-center justify-between text-xs md:text-sm font-mono text-slate-400">
                  <span>{res}</span>
                  {res.includes('http') && (
                    <a
                      href={res.split(' ').pop()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:text-blue-300 hover:underline flex items-center gap-1.5 shrink-0 font-sans font-semibold"
                    >
                      Visit
                      <Search className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
