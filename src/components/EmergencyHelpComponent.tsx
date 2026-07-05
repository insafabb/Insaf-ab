import { useState } from 'react';
import { EMERGENCY_CONTACTS } from '../data/emergency';
import { 
  PhoneCall, 
  ShieldAlert, 
  UserCheck, 
  Baby, 
  Lock, 
  Activity, 
  FlameKindling, 
  UserPlus, 
  AlertTriangle, 
  ExternalLink,
  Info
} from 'lucide-react';

const ICON_MAP: Record<string, any> = {
  PhoneCall,
  ShieldAlert,
  UserCheck,
  Baby,
  Lock,
  Activity,
  FlameKindling,
  UserPlus
};

export default function EmergencyHelpComponent() {
  const [selectedContactId, setSelectedContactId] = useState<string>('e1');

  const selectedContact = EMERGENCY_CONTACTS.find(c => c.id === selectedContactId) || EMERGENCY_CONTACTS[0];
  const SelectedIcon = ICON_MAP[selectedContact.iconName] || PhoneCall;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 bg-[#030712] text-slate-100">
      {/* Alert Header */}
      <div className="bg-amber-500/10 border-l-4 border-amber-500 p-6 rounded-2xl mb-12 shadow-md">
        <div className="flex gap-4 items-start">
          <AlertTriangle className="w-6 h-6 text-amber-500 shrink-0 mt-1" />
          <div className="font-sans">
            <h3 className="font-display font-bold text-amber-400 text-lg mb-1">Immediate Safety Disclaimer</h3>
            <p className="text-amber-200/90 text-sm leading-relaxed">
              If you or someone else is in immediate physical danger, experiencing a medical crisis, or being actively threatened, please dial the <strong>National Emergency Response Service at 112</strong> immediately. The Insaf-AB AI platform is purely educational and does not dispatch emergency first-responders.
            </p>
          </div>
        </div>
      </div>

      <div className="text-center mb-12">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
          Emergency <span className="text-red-500">Hotlines & Guides</span>
        </h1>
        <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto">
          Quick-dial legal and rescue helplines in India, complete with actionable step-by-step guides on how to communicate with authorities.
        </p>
      </div>

      {/* Main split dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact List */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="font-display text-xl font-bold text-white mb-4 px-2">National Hotlines</h2>
          <div className="space-y-2">
            {EMERGENCY_CONTACTS.map((contact) => {
              const ContactIcon = ICON_MAP[contact.iconName] || PhoneCall;
              const isSelected = contact.id === selectedContactId;
              
              return (
                <button
                  key={contact.id}
                  onClick={() => setSelectedContactId(contact.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                    isSelected 
                      ? 'bg-red-500/10 border-red-500/40 shadow-lg text-red-400' 
                      : 'bg-slate-900/60 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900 text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border transition-colors ${
                      isSelected 
                        ? 'bg-red-600 border-red-500/30 text-white' 
                        : 'bg-slate-950 border-slate-800 text-slate-400 group-hover:bg-red-500/10 group-hover:text-red-500 group-hover:border-red-500/30'
                    }`}>
                      <ContactIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm md:text-base group-hover:text-red-400 transition-colors">{contact.name}</h4>
                      <p className="text-red-400 font-mono font-bold text-lg mt-0.5">{contact.number}</p>
                    </div>
                  </div>
                  <div className={`px-2.5 py-1 rounded-md text-xs font-semibold border ${
                    isSelected ? 'bg-red-500/20 text-red-300 border-red-500/20' : 'bg-slate-950 border-slate-800 text-slate-400'
                  }`}>
                    View Guide
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Contact Guide Card */}
        <div className="lg:col-span-7 bg-slate-900/40 p-6 md:p-8 rounded-2xl border border-slate-800/80 shadow-2xl backdrop-blur-xs">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 bg-red-500/20 text-red-400 border border-red-500/30 rounded-xl flex items-center justify-center shadow-md">
              <SelectedIcon className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-bold text-red-400 uppercase tracking-wider font-mono">Selected Hotline</span>
              <h3 className="font-display text-2xl font-bold text-white mt-0.5">{selectedContact.name}</h3>
            </div>
          </div>

          <div className="bg-red-950/40 p-6 rounded-xl border border-red-900/30 text-center mb-8 shadow-inner">
            <p className="text-xs text-red-400 font-bold mb-2 uppercase tracking-widest font-sans">TAP TO CALL FROM MOBILE</p>
            <a 
              href={`tel:${selectedContact.number}`}
              className="font-mono text-4xl md:text-5xl font-extrabold text-red-400 hover:text-red-300 hover:underline tracking-tight flex items-center justify-center gap-3"
            >
              <PhoneCall className="w-8 h-8 md:w-10 h-10 animate-bounce text-red-400" />
              {selectedContact.number}
            </a>
          </div>

          <div className="space-y-6 font-sans">
            <div>
              <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                <Info className="w-4 h-4 text-blue-400" />
                Helpline Purpose
              </h4>
              <p className="text-slate-300 text-sm leading-relaxed">
                {selectedContact.description}
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-red-400" />
                Actionable Procedure Guide
              </h4>
              <ol className="space-y-3.5">
                {selectedContact.actionGuide.map((step, idx) => (
                  <li key={idx} className="flex gap-4 items-start text-sm">
                    <span className="w-6 h-6 rounded-full bg-red-500/20 text-red-400 border border-red-500/20 font-bold flex items-center justify-center shrink-0 text-xs mt-0.5 font-mono">
                      {idx + 1}
                    </span>
                    <span className="text-slate-300 leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Practical General Tip Box */}
          <div className="mt-8 pt-8 border-t border-slate-800/80 bg-slate-950/80 -mx-6 -mb-6 md:-mx-8 md:-mb-8 p-6 rounded-b-2xl font-sans">
            <h5 className="font-semibold text-white text-sm mb-2">Legal Rights Tip when calling Police:</h5>
            <p className="text-xs text-slate-400 leading-relaxed">
              Under Section 173 of the Bharatiya Nagarik Suraksha Sanhita (BNSS), police are bound to register a "Zero FIR" for cognitive offenses irrespective of the jurisdiction. If a local officer refuses to record your complaint, remain calm, record the officer's name/badge, and call the supervisory police commissioner office or dial 112 immediately.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
