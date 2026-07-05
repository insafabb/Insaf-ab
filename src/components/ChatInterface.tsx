import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { saveChat, getSavedChats, deleteChat } from '../firebase';
import { 
  Send, 
  Trash2, 
  Bookmark, 
  Copy, 
  Check, 
  RefreshCw, 
  AlertCircle, 
  Scale, 
  User, 
  HelpCircle,
  Clock
} from 'lucide-react';
import { ChatMessage } from '../types';

const SUGGESTED_QUESTIONS = [
  "What are my basic consumer rights if a seller delivers a fake or defective product?",
  "How can I file an RTI application online in Delhi and what is the fee?",
  "What is a Zero FIR under the new BNSS (Bharatiya Nagarik Suraksha Sanhita)?",
  "What are the legal rights of a woman when arrested by police in India?",
  "How long can a landlord hold a rental security deposit, and how can I reclaim it?"
];

const LANGUAGES = [
  { id: 'english', label: 'English', native: 'English' },
  { id: 'hindi', label: 'Hindi', native: 'हिन्दी' },
  { id: 'kannada', label: 'Kannada', native: 'ಕನ್ನಡ' },
  { id: 'punjabi', label: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
  { id: 'tamil', label: 'Tamil', native: 'தமிழ்' }
];

const PLACEHOLDERS: Record<string, { ask: string; generating: string }> = {
  english: {
    ask: "Ask your legal question (e.g., 'What is a Zero FIR?')...",
    generating: "Generating legal guidance..."
  },
  hindi: {
    ask: "अपना कानूनी प्रश्न पूछें (जैसे, 'शून्य एफआईआर क्या है?')...",
    generating: "कानूनी मार्गदर्शन तैयार किया जा रहा है..."
  },
  kannada: {
    ask: "ನಿಮ್ಮ ಕಾನೂನು ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳಿ (ಉದಾ, 'ಶೂನ್ಯ ಎಫ್‌ಐಆರ್ ಎಂದರೇನು?')...",
    generating: "ಕಾನೂನು ಮಾರ್ಗದರ್ಶನವನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ..."
  },
  punjabi: {
    ask: "ਆਪਣਾ ਕਾਨੂੰਨੀ ਸਵਾਲ ਪੁੱਛੋ (ਜਿਵੇਂ, 'ਜ਼ੀਰੋ ਐੱਫਆਈਆਰ ਕੀ ਹੈ?')...",
    generating: "ਕਾਨੂੰਨੀ ਮਾਰਗਦਰਸ਼ਨ ਤਿਆਰ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ..."
  },
  tamil: {
    ask: "உங்கள் சட்டக் கேள்வியைக் கேளுங்கள் (உதா, 'பூஜ்ஜிய எஃப்ஐஆர் என்றால் என்ன?')...",
    generating: "சட்ட வழிகாட்டுதல் உருவாக்கப்படுகிறது..."
  }
};

interface ChatInterfaceProps {
  currentUser: any;
  onChatSaved?: () => void;
  activeChatHistory?: ChatMessage[] | null;
}

export default function ChatInterface({ currentUser, onChatSaved, activeChatHistory }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('english');

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Sync state if active saved chat history is loaded from parent dashboard
  useEffect(() => {
    if (activeChatHistory) {
      setMessages(activeChatHistory);
    } else {
      setMessages([]);
    }
  }, [activeChatHistory]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: textToSend,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      // Map message history to send to server proxy
      const bodyMessages = [...messages, userMsg].map(m => ({
        role: m.role === 'model' ? 'assistant' : 'user',
        content: m.content
      }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ 
          messages: bodyMessages,
          language: selectedLanguage
        })
      });

      const resData = await response.json();

      if (!response.ok) {
        throw new Error(resData.error || 'Failed to retrieve legal guidance');
      }

      const botMsg: ChatMessage = {
        id: `m-${Date.now()}`,
        role: 'model',
        content: resData.reply,
        timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err: any) {
      console.error(err);
      const errMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'model',
        content: `⚠️ **Error retrieving AI Legal Guidance.**\n\n*Details: ${err.message || 'We could not connect to the Gemini secure server. Please verify your internet connection or check the backend process.'}*`,
        timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(input);
  };

  const handleCopyText = (msgId: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMessageId(msgId);
    setTimeout(() => setCopiedMessageId(null), 2000);
  };

  const handleRegenerate = () => {
    if (messages.length === 0) return;
    // Find last user message
    const lastUserMsgIdx = [...messages].reverse().findIndex(m => m.role === 'user');
    if (lastUserMsgIdx !== -1) {
      const realIdx = messages.length - 1 - lastUserMsgIdx;
      const lastUserContent = messages[realIdx].content;
      // Slice out last bot and last user msg
      setMessages(prev => prev.slice(0, realIdx));
      handleSendMessage(lastUserContent);
    }
  };

  const handleSaveChatSession = async () => {
    if (!currentUser) {
      alert('Please Sign In using Google to save your AI legal chats persistently!');
      return;
    }
    if (messages.length === 0) return;

    setIsSaving(true);
    setSaveSuccess(false);

    try {
      // Create title from first user message
      const firstUserMsg = messages.find(m => m.role === 'user');
      const title = firstUserMsg 
        ? firstUserMsg.content.substring(0, 45) + (firstUserMsg.content.length > 45 ? '...' : '')
        : 'Legal Consultation';

      await saveChat(currentUser.uid, title, messages);
      setSaveSuccess(true);
      if (onChatSaved) onChatSaved();
      setTimeout(() => setSaveSuccess(false), 2000);
    } catch (e) {
      console.error(e);
      alert('Failed to save chat to Firestore database.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleClearHistory = () => {
    if (window.confirm('Clear current chat conversation history?')) {
      setMessages([]);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 flex flex-col h-[calc(100vh-140px)] min-h-[500px] bg-[#030712]">
      {/* Main chat window */}
      <div className="flex-1 bg-slate-900/40 rounded-2xl border border-slate-800/80 shadow-2xl flex flex-col overflow-hidden backdrop-blur-xs">
        {/* Chat window Header */}
        <div className="px-6 py-4 border-b border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-950/80 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600/20 border border-blue-500/30 text-blue-400 rounded-xl flex items-center justify-center shadow-md">
              <Scale className="w-5.5 h-5.5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-white text-sm md:text-base flex items-center gap-1.5">
                Legal Consultant
              </h3>
              <span className="text-xs text-green-400 font-semibold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                Counsel Desk Active
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap justify-between sm:justify-end w-full sm:w-auto">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Language:</span>
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-xs font-semibold rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500/30 text-slate-200 cursor-pointer"
              >
                {LANGUAGES.map(l => (
                  <option key={l.id} value={l.id} className="bg-slate-950 text-slate-200">{l.native} ({l.label})</option>
                ))}
              </select>
            </div>

            <div className="flex gap-2">
              {messages.length > 0 && (
                <>
                  <button
                    onClick={handleSaveChatSession}
                    disabled={isSaving}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                      saveSuccess 
                        ? 'bg-green-500/20 border-green-500/30 text-green-400' 
                        : 'bg-slate-950 hover:bg-slate-800 border-slate-800 text-slate-300'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>{saveSuccess ? 'Saved!' : isSaving ? 'Saving...' : 'Save Chat'}</span>
                  </button>

                  <button
                    onClick={handleClearHistory}
                    className="p-1.5 hover:bg-red-950/40 hover:text-red-400 text-slate-400 rounded-lg border border-slate-800 transition-all cursor-pointer"
                    title="Clear Conversation"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Messages Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-950/20">
          {messages.length === 0 ? (
            <div className="text-center py-10 max-w-xl mx-auto space-y-6">
              <div className="w-16 h-16 bg-blue-600/10 text-blue-400 border border-blue-500/20 rounded-2xl flex items-center justify-center mx-auto shadow-md">
                <Scale className="w-9 h-9" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-white">Legal Advisory Desk</h3>
                <p className="text-slate-400 text-sm mt-2 leading-relaxed">
                  Submit your inquiries regarding Indian consumer protection, employment regulations, property transfer, gender rights, and statutory compliance.
                </p>
              </div>

              {/* Suggested Questions Grid */}
              <div className="space-y-2 text-left pt-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <HelpCircle className="w-3.5 h-3.5" />
                  Suggested Inquiries
                </h4>
                <div className="grid grid-cols-1 gap-2">
                  {SUGGESTED_QUESTIONS.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(q)}
                      className="w-full text-left p-3.5 bg-slate-900 border border-slate-800 rounded-xl hover:border-blue-500/40 text-xs md:text-sm text-slate-200 hover:text-blue-400 transition-all shadow-md flex items-center gap-3 hover:shadow-lg group hover:bg-slate-900/80 cursor-pointer"
                    >
                      <span className="w-6 h-6 bg-slate-950 border border-slate-800 text-blue-400 font-bold rounded-lg flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-500 transition-all font-mono text-xs">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed font-medium">{q}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {messages.map((m) => {
                const isBot = m.role === 'model';
                return (
                  <div
                    key={m.id}
                    className={`flex gap-4 max-w-4xl ${isBot ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
                  >
                    {/* Avatar */}
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-md ${
                      isBot ? 'bg-blue-600/20 border border-blue-500/30 text-blue-400' : 'bg-slate-800 border border-slate-700 text-slate-200'
                    }`}>
                      {isBot ? <Scale className="w-5 h-5" /> : <User className="w-5 h-5" />}
                    </div>

                    {/* Speech bubble */}
                    <div className="space-y-1">
                      <div className={`p-4 md:p-5 rounded-2xl text-sm md:text-base shadow-lg leading-relaxed ${
                        isBot 
                          ? 'bg-slate-950 border border-slate-800 text-slate-200' 
                          : 'bg-blue-600 text-white border border-blue-500/30'
                      }`}>
                        {isBot ? (
                          <div className="markdown-body prose prose-invert max-w-none text-slate-200">
                            <ReactMarkdown>{m.content}</ReactMarkdown>
                          </div>
                        ) : (
                          <p className="whitespace-pre-wrap">{m.content}</p>
                        )}
                      </div>

                      {/* Msg actions */}
                      <div className={`flex items-center gap-3 text-xs text-slate-400 ${isBot ? 'justify-start' : 'justify-end'}`}>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {m.timestamp}
                        </span>

                        {isBot && (
                          <button
                            onClick={() => handleCopyText(m.id, m.content)}
                            className="hover:text-slate-200 p-1 rounded-md hover:bg-slate-800 transition-all flex items-center gap-1 cursor-pointer"
                            title="Copy reply text"
                          >
                            {copiedMessageId === m.id ? (
                              <>
                                <Check className="w-3 h-3 text-green-400" />
                                <span className="text-green-400 font-semibold">Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Typing indicator */}
              {loading && (
                <div className="flex gap-4 max-w-2xl mr-auto">
                  <div className="w-9 h-9 bg-blue-600/20 border border-blue-500/30 text-blue-400 rounded-xl flex items-center justify-center shrink-0">
                    <Scale className="w-5 h-5" />
                  </div>
                  <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl shadow-lg flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input Footer Form */}
        <div className="p-4 border-t border-slate-800/80 bg-slate-950/80 shrink-0">
          <form onSubmit={handleSubmit} className="relative flex gap-2 items-center">
            {messages.length > 0 && !loading && (
              <button
                type="button"
                onClick={handleRegenerate}
                className="p-3 border border-slate-800 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-all shrink-0 cursor-pointer"
                title="Regenerate last answer"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            )}

            <div className="flex-1 relative font-sans">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={loading}
                placeholder={loading ? (PLACEHOLDERS[selectedLanguage]?.generating || PLACEHOLDERS.english.generating) : (PLACEHOLDERS[selectedLanguage]?.ask || PLACEHOLDERS.english.ask)}
                className="w-full pl-4 pr-12 py-3.5 bg-slate-900 border border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 text-slate-100 placeholder-slate-500 transition-all disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="absolute right-2.5 top-2.5 p-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-all shadow-md disabled:opacity-40 disabled:hover:bg-blue-600 cursor-pointer"
              >
                <Send className="w-4.5 h-4.5" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
