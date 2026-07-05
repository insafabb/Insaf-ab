import React, { useState, useEffect } from 'react';
import { LAWYERS, SPECIALIZATIONS, CITIES } from '../data/lawyers';
import { saveConsultation } from '../firebase';
import { 
  Search, 
  MapPin, 
  Award, 
  Languages, 
  DollarSign, 
  Star, 
  Phone, 
  Mail, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  X,
  Briefcase
} from 'lucide-react';

interface LawyerDirectoryProps {
  currentUser: any;
  onBookingConfirmed?: () => void;
}

export default function LawyerDirectory({ currentUser, onBookingConfirmed }: LawyerDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('All Specializations');
  const [selectedCity, setSelectedCity] = useState('All Cities');

  // Booking states
  const [bookingLawyer, setBookingLawyer] = useState<any>(null);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('10:00 AM');
  const [bookingType, setBookingType] = useState<'video' | 'in-person' | 'phone'>('video');
  const [bookingNotes, setBookingNotes] = useState('');
  const [isBookingSubmitting, setIsBookingSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Filter lawyers
  const filteredLawyers = LAWYERS.filter(lawyer => {
    const matchesSearch = lawyer.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialization = selectedSpecialization === 'All Specializations' || lawyer.specialization.toLowerCase().includes(selectedSpecialization.toLowerCase().split(' ')[0]);
    const matchesCity = selectedCity === 'All Cities' || lawyer.city === selectedCity;
    return matchesSearch && matchesSpecialization && matchesCity;
  });

  const handleOpenBooking = (lawyer: any) => {
    setBookingLawyer(lawyer);
    setBookingSuccess(false);
    setBookingDate('');
    setBookingNotes('');
  };

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingLawyer || !bookingDate) return;

    setIsBookingSubmitting(true);
    try {
      if (currentUser) {
        await saveConsultation({
          userId: currentUser.uid,
          lawyerId: bookingLawyer.id,
          lawyerName: bookingLawyer.name,
          date: bookingDate,
          time: bookingTime,
          type: bookingType,
          status: 'scheduled',
          notes: bookingNotes
        });
      } else {
        // Save to guest bookings locally
        const guestBookings = JSON.parse(localStorage.getItem('guest_bookings') || '[]');
        guestBookings.push({
          id: 'guest-' + Date.now(),
          lawyerId: bookingLawyer.id,
          lawyerName: bookingLawyer.name,
          date: bookingDate,
          time: bookingTime,
          type: bookingType,
          status: 'scheduled',
          notes: bookingNotes,
          timestamp: Date.now()
        });
        localStorage.setItem('guest_bookings', JSON.stringify(guestBookings));
      }
      setBookingSuccess(true);
      if (onBookingConfirmed) onBookingConfirmed();
    } catch (e) {
      console.error(e);
      alert('Failed to schedule booking. Please try again.');
    } finally {
      setIsBookingSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 bg-[#030712] text-slate-100">
      {/* Title */}
      <div className="text-center mb-12">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
          Find a <span className="text-blue-400">Qualified Lawyer</span>
        </h1>
        <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto">
          Search and schedule direct consultations with certified, top-rated legal professionals across major Indian cities.
        </p>
      </div>

      {/* Filter Section */}
      <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800/80 shadow-2xl mb-10 backdrop-blur-xs">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-sans">
          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search lawyers by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 text-slate-100 placeholder-slate-500 transition-all"
            />
            <Search className="absolute left-3 top-3.5 w-4.5 h-4.5 text-slate-500" />
          </div>

          {/* Specialization Filter */}
          <div>
            <select
              value={selectedSpecialization}
              onChange={(e) => setSelectedSpecialization(e.target.value)}
              className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 text-slate-200 font-semibold cursor-pointer"
            >
              {SPECIALIZATIONS.map(spec => (
                <option key={spec} value={spec} className="bg-slate-950 text-slate-200">{spec}</option>
              ))}
            </select>
          </div>

          {/* City Filter */}
          <div>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 text-slate-200 font-semibold cursor-pointer"
            >
              {CITIES.map(city => (
                <option key={city} value={city} className="bg-slate-950 text-slate-200">{city}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Lawyers list */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredLawyers.length > 0 ? (
          filteredLawyers.map((lawyer) => (
            <div key={lawyer.id} className="bg-slate-900/40 rounded-2xl border border-slate-800/80 shadow-2xl hover:border-blue-500/30 hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden backdrop-blur-xs">
              <div className="p-6">
                {/* Header info */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-display font-bold text-lg text-white leading-tight">{lawyer.name}</h3>
                    <div className="flex items-center gap-1.5 bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2.5 py-1 rounded-md text-xs font-bold mt-2.5 w-fit">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span>{lawyer.rating}</span>
                    </div>
                  </div>
                </div>

                {/* Specifics */}
                <div className="space-y-4 text-sm text-slate-300 border-t border-slate-800/50 pt-4 font-sans">
                  <div className="flex items-center gap-3">
                    <Briefcase className="w-4 h-4 text-slate-500 shrink-0" />
                    <span>Specialization: <strong className="text-white">{lawyer.specialization}</strong></span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Award className="w-4 h-4 text-slate-500 shrink-0" />
                    <span>Experience: <strong className="text-white">{lawyer.experience} Years</strong></span>
                  </div>

                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-slate-500 shrink-0" />
                    <span>Location: <strong className="text-white">{lawyer.city}</strong></span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Languages className="w-4 h-4 text-slate-500 shrink-0" />
                    <span>Languages: <strong className="text-white">{lawyer.languages.join(', ')}</strong></span>
                  </div>

                  <div className="flex items-center gap-3">
                    <DollarSign className="w-4 h-4 text-slate-500 shrink-0" />
                    <span>Consultation Fee: <strong className="text-blue-400 text-base">₹{lawyer.consultationFee}</strong></span>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="bg-slate-950/80 p-4 border-t border-slate-800/80 flex gap-2">
                <a
                  href={`mailto:${lawyer.email}`}
                  className="p-2.5 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 rounded-xl transition-all"
                  title="Send Mail"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href={`tel:${lawyer.phone}`}
                  className="p-2.5 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 rounded-xl transition-all"
                  title="Call Phone"
                >
                  <Phone className="w-4 h-4" />
                </a>
                <button
                  onClick={() => handleOpenBooking(lawyer)}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold text-xs py-2.5 rounded-xl transition-all shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  Book Appointment
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-20 bg-slate-900/40 border border-slate-800/80 rounded-2xl">
            <Briefcase className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <h3 className="font-semibold text-slate-300 text-lg">No Lawyers Found</h3>
            <p className="text-slate-500 text-sm max-w-sm mx-auto mt-2 leading-relaxed">
              We couldn't find any lawyers matching your exact search terms. Try widening your specialization or selecting a different city.
            </p>
          </div>
        )}
      </div>

      {/* Booking Form Dialog Modal */}
      {bookingLawyer && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
          <div className="relative bg-slate-950 border border-slate-800 rounded-3xl max-w-lg w-full p-6 md:p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            {/* Close button */}
            <button
              onClick={() => setBookingLawyer(null)}
              className="absolute top-4 right-4 p-2 hover:bg-slate-800 text-slate-400 hover:text-slate-200 rounded-full transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {bookingSuccess ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-500/20 text-green-400 border border-green-500/30 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-2">Booking Scheduled!</h3>
                <p className="text-slate-400 text-sm max-w-sm mx-auto mb-8 leading-relaxed">
                  Your legal consultation with <strong className="text-white">{bookingLawyer.name}</strong> is successfully scheduled. You can view all details in your Dashboard.
                </p>
                <button
                  onClick={() => setBookingLawyer(null)}
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-md cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirmBooking} className="space-y-6">
                <div>
                  <span className="text-xs font-bold text-blue-400 uppercase tracking-wider font-mono">Confirm Schedule</span>
                  <h3 className="font-display text-2xl font-bold text-white mt-1">Book Consultation</h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                    Scheduling a slot with {bookingLawyer.name} (Specialist in {bookingLawyer.specialization})
                  </p>
                </div>

                <div className="space-y-4 font-sans">
                  {/* Select consultation format */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-wide">Consultation Type</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'video', label: 'Video Call' },
                        { id: 'phone', label: 'Phone Call' },
                        { id: 'in-person', label: 'In-Person' }
                      ].map((format) => (
                        <button
                          key={format.id}
                          type="button"
                          onClick={() => setBookingType(format.id as any)}
                          className={`py-2 px-3 rounded-xl border text-xs font-semibold text-center transition-all cursor-pointer ${
                            bookingType === format.id
                              ? 'bg-blue-600/20 border-blue-500/40 text-blue-400 font-bold'
                              : 'border-slate-800 hover:bg-slate-900 text-slate-300'
                          }`}
                        >
                          {format.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Date picker */}
                    <div>
                      <label htmlFor="bookingDate" className="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-wide">Date</label>
                      <input
                        id="bookingDate"
                        type="date"
                        required
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full px-3 py-2.5 border border-slate-800 bg-slate-900 rounded-xl text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400"
                      />
                    </div>

                    {/* Time picker */}
                    <div>
                      <label htmlFor="bookingTime" className="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-wide">Preferred Time</label>
                      <select
                        id="bookingTime"
                        value={bookingTime}
                        onChange={(e) => setBookingTime(e.target.value)}
                        className="w-full px-3 py-2.5 border border-slate-800 bg-slate-900 rounded-xl text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400 cursor-pointer"
                      >
                        <option className="bg-slate-900 text-slate-200">09:00 AM</option>
                        <option className="bg-slate-900 text-slate-200">10:00 AM</option>
                        <option className="bg-slate-900 text-slate-200">11:00 AM</option>
                        <option className="bg-slate-900 text-slate-200">12:00 PM</option>
                        <option className="bg-slate-900 text-slate-200">02:00 PM</option>
                        <option className="bg-slate-900 text-slate-200">03:00 PM</option>
                        <option className="bg-slate-900 text-slate-200">04:00 PM</option>
                        <option className="bg-slate-900 text-slate-200">05:00 PM</option>
                      </select>
                    </div>
                  </div>

                  {/* Notes / Case Description */}
                  <div>
                    <label htmlFor="bookingNotes" className="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-wide">Case Summary & Query</label>
                    <textarea
                      id="bookingNotes"
                      rows={3}
                      value={bookingNotes}
                      onChange={(e) => setBookingNotes(e.target.value)}
                      placeholder="Briefly describe your dispute or query so the lawyer can prepare."
                      className="w-full px-3 py-2.5 border border-slate-800 bg-slate-900 rounded-xl text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400 placeholder-slate-600"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-sm">
                  <div>
                    <p className="text-slate-400 text-xs">Consultation Fee</p>
                    <p className="text-white font-bold text-lg">₹{bookingLawyer.consultationFee}</p>
                  </div>

                  <button
                    type="submit"
                    disabled={isBookingSubmitting}
                    className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-md flex items-center gap-2 disabled:opacity-50 cursor-pointer animate-pulse"
                  >
                    {isBookingSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Scheduling...</span>
                      </>
                    ) : (
                      <>
                        <Clock className="w-4 h-4" />
                        <span>Confirm Appointment</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
