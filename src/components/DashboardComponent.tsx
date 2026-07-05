import { useState, useEffect } from 'react';
import { getSavedChats, deleteChat, getConsultations, getUserProgress, googleSignOut } from '../firebase';
import { LIBRARY_CATEGORIES } from '../data/library';
import { 
  User, 
  Bookmark, 
  MessageSquare, 
  Calendar, 
  Trash2, 
  LogOut, 
  Award, 
  Sparkles, 
  Clock, 
  MapPin, 
  ExternalLink,
  BookOpen,
  ArrowRight,
  BookMarked
} from 'lucide-react';
import { SavedChat, Consultation, UserProgress } from '../types';

interface DashboardProps {
  currentUser: any;
  onLogout: () => void;
  onSelectSavedChat: (history: any[]) => void;
  onNavigateToLibrary: (categoryId: string) => void;
}

export default function DashboardComponent({ 
  currentUser, 
  onLogout, 
  onSelectSavedChat, 
  onNavigateToLibrary 
}: DashboardProps) {
  const [savedChats, setSavedChats] = useState<SavedChat[]>([]);
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [chatsLoading, setChatsLoading] = useState(true);
  const [consultationsLoading, setConsultationsLoading] = useState(true);

  const fetchDashboardData = async () => {
    if (!currentUser) return;
    
    try {
      setChatsLoading(true);
      const chats = await getSavedChats(currentUser.uid);
      setSavedChats(chats);
    } catch (e) {
      console.error(e);
    } finally {
      setChatsLoading(false);
    }

    try {
      setConsultationsLoading(true);
      const bookings = await getConsultations(currentUser.uid);
      setConsultations(bookings);
    } catch (e) {
      console.error(e);
    } finally {
      setConsultationsLoading(false);
    }

    try {
      const userProgress = await getUserProgress(currentUser.uid);
      setProgress(userProgress);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [currentUser]);

  const handleDeleteChat = async (e: React.MouseEvent, chatId: string) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this saved chat session?')) return;
    try {
      await deleteChat(chatId);
      setSavedChats(prev => prev.filter(c => c.id !== chatId));
    } catch (err) {
      console.error(err);
    }
  };

  const handleSignOut = async () => {
    try {
      await googleSignOut();
      onLogout();
    } catch (e) {
      console.error(e);
    }
  };

  // Map bookmarked category IDs to real categories
  const bookmarkedCategories = LIBRARY_CATEGORIES.filter(cat => 
    progress?.bookmarkedArticles?.includes(cat.id)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 space-y-12 bg-[#030712] text-slate-100">
      {/* Profile Header Block */}
      <div className="bg-slate-900/40 p-6 md:p-8 rounded-3xl border border-slate-800/80 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-xs">
        <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
          {currentUser?.photoURL ? (
            <img
              src={currentUser.photoURL}
              alt={currentUser.displayName || 'User profile'}
              className="w-20 h-20 rounded-full border-4 border-slate-800 object-cover shadow-md"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-20 h-20 bg-blue-600/15 border border-blue-500/20 text-blue-400 rounded-full flex items-center justify-center shadow-md">
              <User className="w-10 h-10" />
            </div>
          )}
          <div className="font-sans">
            <h1 className="font-display text-3xl font-bold text-white tracking-tight">
              Welcome, {currentUser?.displayName || 'Citizen'}
            </h1>
            <p className="text-slate-400 text-sm mt-0.5">{currentUser?.email}</p>
            <div className="flex flex-wrap gap-2 mt-3.5 justify-center md:justify-start">
              <span className="bg-blue-600/15 text-blue-400 border border-blue-500/20 text-xs font-semibold px-2.5 py-1 rounded-md flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" />
                Verified Legal Learner
              </span>
              <span className="bg-amber-500/15 text-amber-400 border border-amber-500/20 text-xs font-semibold px-2.5 py-1 rounded-md flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                {progress?.learningPoints || 10} Legal XP
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={handleSignOut}
          className="bg-slate-950 border border-slate-800 hover:bg-red-500/10 hover:text-red-400 text-slate-300 hover:border-red-500/30 font-semibold text-sm py-2.5 px-5 rounded-xl transition-all flex items-center gap-2 shrink-0 cursor-pointer shadow-sm"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Saved Chats & Appointments */}
        <div className="lg:col-span-8 space-y-8">
          {/* Appointment History */}
          <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800/80 shadow-2xl backdrop-blur-xs">
            <h3 className="font-display font-bold text-white text-lg mb-6 flex items-center gap-2.5">
              <Calendar className="text-blue-400 w-5 h-5" />
              Scheduled Consultations
            </h3>

            {consultationsLoading ? (
              <div className="text-center py-10">
                <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                <p className="text-xs text-slate-400">Loading scheduled slots...</p>
              </div>
            ) : consultations.length > 0 ? (
              <div className="space-y-3 font-sans">
                {consultations.map((booking) => (
                  <div key={booking.id} className="p-4 bg-slate-950/80 border border-slate-800/80 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex gap-4 items-start">
                      <div className="w-10 h-10 bg-blue-600/15 text-blue-400 border border-blue-500/20 rounded-lg flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-sm md:text-base">{booking.lawyerName}</h4>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400 mt-1">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-slate-500" />
                            {booking.date} at {booking.time}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-slate-500" />
                            Format: <strong className="text-blue-400 uppercase">{booking.type}</strong>
                          </span>
                        </div>
                        {booking.notes && (
                          <p className="text-xs text-slate-300 mt-2.5 bg-slate-900 border border-slate-800/60 p-2.5 rounded">
                            <strong>My Query:</strong> "{booking.notes}"
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between md:justify-end gap-3 pt-3 md:pt-0 border-t md:border-0 border-slate-800/80">
                      <span className={`px-2.5 py-1 rounded-md text-xs font-bold border ${
                        booking.status === 'scheduled' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-slate-900 text-slate-400 border-slate-800'
                      }`}>
                        {booking.status === 'scheduled' ? 'Scheduled' : booking.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-slate-950/40 rounded-xl border border-dashed border-slate-800 font-sans">
                <Calendar className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                <h4 className="font-semibold text-slate-300 text-sm">No Consultations Scheduled</h4>
                <p className="text-slate-500 text-xs max-w-xs mx-auto mt-1">
                  Connect with a certified panel lawyer in the directory and book your quick slot today.
                </p>
              </div>
            )}
          </div>

          {/* Saved Chat Histories */}
          <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800/80 shadow-2xl backdrop-blur-xs">
            <h3 className="font-display font-bold text-white text-lg mb-6 flex items-center gap-2.5">
              <MessageSquare className="text-blue-400 w-5 h-5" />
              Saved Legal Conversations
            </h3>

            {chatsLoading ? (
              <div className="text-center py-10">
                <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                <p className="text-xs text-slate-400">Retrieving conversation records...</p>
              </div>
            ) : savedChats.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans">
                {savedChats.map((chat) => (
                  <div
                    key={chat.id}
                    onClick={() => onSelectSavedChat(chat.messages)}
                    className="p-4 bg-slate-950/80 hover:bg-slate-900/60 border border-slate-800 hover:border-blue-500/30 rounded-xl flex justify-between items-start cursor-pointer group transition-all"
                  >
                    <div className="space-y-2">
                      <h4 className="font-semibold text-white text-sm line-clamp-1 group-hover:text-blue-400 transition-colors">
                        {chat.title}
                      </h4>
                      <p className="text-xs text-slate-500 font-medium">
                        {chat.messages.length} exchanges • {new Date(chat.timestamp).toLocaleDateString('en-IN')}
                      </p>
                    </div>

                    <button
                      onClick={(e) => handleDeleteChat(e, chat.id)}
                      className="p-1.5 hover:bg-red-500/10 text-slate-500 hover:text-red-400 rounded-lg transition-all cursor-pointer"
                      title="Delete saved chat"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-slate-950/40 rounded-xl border border-dashed border-slate-800 font-sans">
                <MessageSquare className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                <h4 className="font-semibold text-slate-300 text-sm">No Saved Sessions</h4>
                <p className="text-slate-500 text-xs max-w-xs mx-auto mt-1">
                  Submit queries to the <strong>Legal Consultant</strong> and save your sessions to review them here.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Learning bookmarks & stats */}
        <div className="lg:col-span-4 space-y-8">
          {/* Bookmarked legal categories */}
          <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800/80 shadow-2xl backdrop-blur-xs">
            <h3 className="font-display font-bold text-white text-lg mb-6 flex items-center gap-2.5">
              <BookMarked className="text-amber-400 w-5 h-5" />
              Bookmarked Articles
            </h3>

            {bookmarkedCategories.length > 0 ? (
              <div className="space-y-3 font-sans">
                {bookmarkedCategories.map((cat) => (
                  <div
                    key={cat.id}
                    onClick={() => onNavigateToLibrary(cat.id)}
                    className="p-3 bg-slate-950/80 hover:bg-slate-900/60 border border-slate-800 hover:border-amber-500/30 rounded-xl flex items-center justify-between cursor-pointer group transition-all"
                  >
                    <div>
                      <h4 className="font-bold text-white text-xs group-hover:text-amber-400 transition-colors">
                        {cat.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{cat.description}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 transition-all group-hover:translate-x-1" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 bg-slate-950/40 rounded-xl border border-dashed border-slate-800 font-sans">
                <BookOpen className="w-8 h-8 text-slate-600 mx-auto mb-3" />
                <h4 className="font-semibold text-slate-300 text-xs">No Bookmarked Articles</h4>
                <p className="text-[11px] text-slate-500 max-w-[200px] mx-auto mt-1 leading-relaxed">
                  Browse the <strong>Legal Library</strong> tab and bookmark summaries to study later!
                </p>
              </div>
            )}
          </div>

          {/* Gamification progress box */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white p-6 rounded-2xl border border-slate-800/80 shadow-2xl space-y-4 font-sans">
            <h4 className="font-display font-bold text-sm tracking-wide uppercase text-amber-400 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              Learning Progress
            </h4>
            <div>
              <p className="text-3xl font-extrabold">{progress?.learningPoints || 10} XP</p>
              <p className="text-xs text-slate-400 mt-1.5">Keep studying Indian laws to level up!</p>
            </div>
            
            <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
              <div 
                className="bg-amber-400 h-1.5 rounded-full transition-all" 
                style={{ width: `${Math.min(100, ((progress?.learningPoints || 10) / 250) * 100)}%` }}
              ></div>
            </div>

            <div className="flex justify-between text-[11px] text-slate-400 font-semibold">
              <span>Level 1: Novice Citizen</span>
              <span>Level 2: Advocate Master (250 XP)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
