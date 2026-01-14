
import React, { useState } from 'react';
import { MapPin, Phone, MessageSquare, Clock, Send } from 'lucide-react';

const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    requirement: 'Home',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to a server
    console.log('Lead Captured:', formState);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Get in Touch</h1>
          <p className="text-slate-500 max-w-2xl mx-auto">Book a private showroom tour or request a comprehensive quotation for your architectural project.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info Card */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
              <h3 className="text-xl font-bold mb-8">Showroom Information</h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-slate-50 p-3 rounded-xl mr-4 text-slate-900 border border-slate-100">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold mb-1">Our Location</p>
                    <p className="text-slate-500 text-sm leading-relaxed">123 Stone Avenue, Marble District,<br />Interior City, 560001</p>
                    <a href="#" className="text-slate-900 font-bold text-xs underline mt-2 inline-block">Open in Google Maps</a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-slate-50 p-3 rounded-xl mr-4 text-slate-900 border border-slate-100">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold mb-1">Direct Call</p>
                    <p className="text-slate-500 text-sm">+1 (234) 567-8900</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-slate-50 p-3 rounded-xl mr-4 text-slate-900 border border-slate-100">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold mb-1">WhatsApp Enquiries</p>
                    <p className="text-slate-500 text-sm">+1 987 654 3210</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-slate-50 p-3 rounded-xl mr-4 text-slate-900 border border-slate-100">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold mb-1">Opening Hours</p>
                    <p className="text-slate-500 text-sm">Mon - Sat: 10:00 AM - 07:30 PM<br />Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="h-64 rounded-[2rem] overflow-hidden bg-slate-200 relative grayscale hover:grayscale-0 transition-all">
              <img src="https://picsum.photos/seed/map/800/400" className="w-full h-full object-cover" alt="Map Location" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-xl">
                  <MapPin className="w-8 h-8 text-slate-900 mx-auto mb-2" />
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-900">Showroom Entrance</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-slate-900 text-white p-8 md:p-12 rounded-[2rem] shadow-2xl">
            <h3 className="text-2xl font-bold mb-8">Request a Quote</h3>
            {submitted ? (
              <div className="bg-white/10 p-8 rounded-3xl text-center">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Send className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold mb-2">Message Sent!</h4>
                <p className="text-slate-400 text-sm">Our stone experts will reach out to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Full Name</label>
                  <input 
                    required
                    type="text" 
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                    placeholder="Enter your name" 
                    className="w-full bg-slate-800 border-none rounded-2xl p-4 focus:ring-2 focus:ring-slate-700 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Phone Number</label>
                  <input 
                    required
                    type="tel" 
                    value={formState.phone}
                    onChange={(e) => setFormState({...formState, phone: e.target.value})}
                    placeholder="+1 (000) 000-0000" 
                    className="w-full bg-slate-800 border-none rounded-2xl p-4 focus:ring-2 focus:ring-slate-700 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Requirement Type</label>
                  <select 
                    value={formState.requirement}
                    onChange={(e) => setFormState({...formState, requirement: e.target.value as any})}
                    className="w-full bg-slate-800 border-none rounded-2xl p-4 focus:ring-2 focus:ring-slate-700 transition-all appearance-none"
                  >
                    <option value="Home">Residential / Home</option>
                    <option value="Office">Commercial / Office</option>
                    <option value="Project">Architectural Project</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Message (Optional)</label>
                  <textarea 
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                    placeholder="Tell us about your project or specific materials you like..." 
                    className="w-full bg-slate-800 border-none rounded-2xl p-4 focus:ring-2 focus:ring-slate-700 transition-all resize-none"
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="w-full py-4 bg-white text-slate-900 rounded-2xl font-bold text-lg hover:bg-slate-100 transition-all shadow-xl shadow-white/5"
                >
                  Send Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
