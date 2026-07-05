import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address format';
    }
    if (!formData.message.trim()) newErrors.message = 'Message content cannot be empty';
    if (formData.phone.trim() && !/^[0-9+\s-]{8,15}$/.test(formData.phone)) {
      newErrors.phone = 'Invalid phone number format';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    // Simulate API call to save contact query or firestore save
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 bg-[#030712] text-slate-100">
      <div className="text-center mb-12">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
          Contact <span className="text-blue-400">Our Team</span>
        </h1>
        <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto">
          Have queries, feedback, or business partnership requests? Reach out to us, and we will get back within 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Contact info details */}
        <div className="lg:col-span-1 bg-slate-900/40 p-8 rounded-2xl border border-slate-800/80 shadow-2xl flex flex-col justify-between backdrop-blur-xs">
          <div>
            <h2 className="font-display text-2xl font-bold text-white mb-6">Get in Touch</h2>
            <p className="text-slate-400 text-sm mb-8 font-sans">
              We are headquartered in New Delhi and collaborate with legal aid networks across India.
            </p>

            <div className="space-y-6 font-sans">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-600/15 text-blue-400 border border-blue-500/20 rounded-lg flex items-center justify-center shrink-0 shadow-sm">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">Email Support</h4>
                  <p className="text-slate-400 text-sm mt-0.5">support@insafab.in</p>
                  <p className="text-slate-400 text-sm">info@insafab.in</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-amber-500/15 text-amber-400 border border-amber-500/20 rounded-lg flex items-center justify-center shrink-0 shadow-sm">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">Contact Number</h4>
                  <p className="text-slate-400 text-sm mt-0.5">+91 11 4059 2929</p>
                  <p className="text-slate-400 text-sm">Mon-Sat, 9:00 AM - 6:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 rounded-lg flex items-center justify-center shrink-0 shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">Head Office</h4>
                  <p className="text-slate-400 text-sm mt-0.5 leading-relaxed">
                    4th Floor, Justice Tower, Barakhamba Road, Connaught Place, New Delhi - 110001
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-800/80 font-sans">
            <p className="text-xs text-slate-500 leading-relaxed">
              * Note: Insaf-AB does not answer personal legal questions via phone or support email. Please use the <strong>AI Legal Assistant</strong> or book an appointment with a verified lawyer.
            </p>
          </div>
        </div>

        {/* Contact form */}
        <div className="lg:col-span-2 bg-slate-900/40 p-8 md:p-10 rounded-2xl border border-slate-800/80 shadow-2xl backdrop-blur-xs">
          {submitted ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-green-500/20 text-green-400 border border-green-500/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">Message Received!</h2>
              <p className="text-slate-300 max-w-md mx-auto mb-8 leading-relaxed font-sans">
                Thank you for contacting Insaf-AB. We have received your query and will respond to you within 24 hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-md cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h2 className="font-display text-2xl font-bold text-white mb-2">Send Us a Message</h2>
              <p className="text-slate-400 text-sm mb-6 font-sans">
                Fill out the form below, and our support coordinators will route your inquiry to the right department.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-300 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.name ? 'border-red-500 focus:ring-red-500/30' : 'border-slate-800 focus:ring-blue-500/40'
                    } focus:outline-none focus:ring-2 focus:border-blue-400 transition-all bg-slate-950 text-slate-100 placeholder-slate-600 text-sm`}
                    placeholder="e.g. Advait Sharma"
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1.5">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-300 mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.email ? 'border-red-500 focus:ring-red-500/30' : 'border-slate-800 focus:ring-blue-500/40'
                    } focus:outline-none focus:ring-2 focus:border-blue-400 transition-all bg-slate-950 text-slate-100 placeholder-slate-600 text-sm`}
                    placeholder="e.g. advait@gmail.com"
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1.5">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-slate-300 mb-2">
                    Phone Number (Optional)
                  </label>
                  <input
                    id="phone"
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.phone ? 'border-red-500 focus:ring-red-500/30' : 'border-slate-800 focus:ring-blue-500/40'
                    } focus:outline-none focus:ring-2 focus:border-blue-400 transition-all bg-slate-950 text-slate-100 placeholder-slate-600 text-sm`}
                    placeholder="e.g. +91 98765 43210"
                  />
                  {errors.phone && <p className="text-red-400 text-xs mt-1.5">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-slate-300 mb-2">
                    Subject (Optional)
                  </label>
                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-800 focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400 focus:outline-none transition-all bg-slate-950 text-slate-100 placeholder-slate-600 text-sm"
                    placeholder="e.g. Media inquiry / Partnership"
                  />
                </div>
              </div>

              <div className="font-sans">
                <label htmlFor="message" className="block text-sm font-semibold text-slate-300 mb-2">
                  Your Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border ${
                    errors.message ? 'border-red-500 focus:ring-red-500/30' : 'border-slate-800 focus:ring-blue-500/40'
                  } focus:outline-none focus:ring-2 focus:border-blue-400 transition-all bg-slate-950 text-slate-100 placeholder-slate-600 text-sm`}
                  placeholder="Tell us what you need..."
                />
                {errors.message && <p className="text-red-400 text-xs mt-1.5">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Inquiry
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
