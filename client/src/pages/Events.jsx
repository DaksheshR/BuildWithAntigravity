import React, { useEffect, useState } from 'react';
import { 
  Calendar, MapPin, Users, Ticket, Search, CheckCircle, 
  Send, AlertCircle, X, ChevronRight, HelpCircle 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function Events() {
  const [events, setEvents] = useState([]);
  const [filterCategory, setFilterCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Registration Modal State
  const [registeringEvent, setRegisteringEvent] = useState(null);
  const [regForm, setRegForm] = useState({
    name: '', email: '', phone: '', department: '', college: ''
  });
  const [regSubmitting, setRegSubmitting] = useState(false);
  const [regStatus, setRegStatus] = useState(null);

  async function fetchEvents() {
    try {
      const res = await fetch('/api/events');
      const json = await res.json();
      if (json.success) {
        setEvents(json.data);
      }
    } catch (err) {
      // Offline fallback
      setEvents([
        { id: 1, title: 'CASCALL 2026', category: 'Cultural', date: '2026-08-14', time: '09:00 AM - 05:00 PM', venue: 'GRD Auditorium', description: 'The mega annual inter-collegiate cultural extravaganza celebrating arts, music, dance and theater.', coordinator: 'Dr. S. Radhakrishnan (Fine Arts Convener)', registration_fee: 150, total_seats: 500, registered_count: 240 },
        { id: 2, title: 'PSG Cyber Fest 26', category: 'Technical', date: '2026-07-22', time: '09:30 AM - 04:30 PM', venue: 'Computer Science Seminar Hall', description: 'A premium national level coding, debugging, and web designing symposium hosted by Department of Computer Science.', coordinator: 'Dr. K. Arumugam', registration_fee: 100, total_seats: 250, registered_count: 85 },
        { id: 3, title: 'Innovation & Startup Meet', category: 'Workshop', date: '2026-07-10', time: '10:00 AM - 03:00 PM', venue: 'GRD Incubator Cell', description: 'A masterclass workshop on pitching startups, secure funding, and understanding IP rights/patents.', coordinator: 'Dr. M. Vidya', registration_fee: 0, total_seats: 100, registered_count: 42 },
        { id: 4, title: 'International Bio-Symposium', category: 'Symposium', date: '2026-09-05', time: '09:00 AM - 04:00 PM', venue: 'Library Conference Hall', description: 'Recent research trends in biotechnology and molecular science with speakers from MIT and IITs.', coordinator: 'Dr. J. Preethi', registration_fee: 200, total_seats: 150, registered_count: 60 }
      ]);
    }
  }

  useEffect(() => {
    fetchEvents();
  }, []);

  const categories = ['All', 'Technical', 'Cultural', 'Workshop', 'Symposium'];

  const filteredEvents = events.filter(ev => {
    const matchCategory = filterCategory === 'All' || ev.category === filterCategory;
    const matchSearch = ev.title.toLowerCase().includes(searchQuery.toLowerCase()) || ev.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    if (!regForm.name || !regForm.email || !regForm.phone || !regForm.department || !regForm.college) {
      alert('Please fill out all fields.');
      return;
    }

    setRegSubmitting(true);
    setRegStatus(null);

    try {
      const res = await fetch('/api/events/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event_id: registeringEvent.id,
          name: regForm.name,
          email: regForm.email,
          phone: regForm.phone,
          department: regForm.department,
          college: regForm.college
        })
      });
      const data = await res.json();
      if (data.success) {
        setRegStatus({ success: true, message: data.message });
        confetti({ particleCount: 100, spread: 60 });
        // Refresh event data to update seat counters
        fetchEvents();
        // Reset form
        setRegForm({ name: '', email: '', phone: '', department: '', college: '' });
      } else {
        setRegStatus({ success: false, message: data.message });
      }
    } catch (err) {
      // Mock Fallback
      setTimeout(() => {
        setRegStatus({ success: true, message: 'Successfully registered for this event (Offline Mock)!' });
        confetti({ particleCount: 80, spread: 50 });
        setEvents(prev => prev.map(ev => 
          ev.id === registeringEvent.id ? { ...ev, registered_count: ev.registered_count + 1 } : ev
        ));
        setRegForm({ name: '', email: '', phone: '', department: '', college: '' });
      }, 500);
    } finally {
      setRegSubmitting(false);
    }
  };

  return (
    <div className="py-12 space-y-12">
      
      {/* Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-bold tracking-widest text-brand-600 dark:text-brand-400 uppercase">Calendar</span>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl">Campus Events & Symposiums</h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-xs sm:text-sm leading-relaxed">
          Participate in technical symposiums, research workshops, and our flagship cultural fest CASCALL. Reserve seats directly below.
        </p>
      </section>

      {/* Categories and Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/50 dark:border-slate-800">
          
          <div className="flex flex-wrap gap-1.5 justify-center sm:justify-start">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                  filterCategory === cat 
                    ? 'bg-brand-600 text-white shadow-sm' 
                    : 'bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search events, topics..."
              className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((ev) => (
              <div 
                key={ev.id} 
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-6 rounded-2xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="px-2.5 py-0.5 bg-brand-50 text-brand-600 dark:bg-brand-950/40 dark:text-brand-400 rounded text-[9px] font-bold uppercase">{ev.category}</span>
                    <span className="text-xs text-slate-400 flex items-center font-semibold">
                      <Calendar className="w-3.5 h-3.5 text-brand-500 mr-1.5" />
                      {ev.date}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">{ev.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">{ev.description}</p>
                  
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between border-b border-slate-100 dark:border-slate-800/85 pb-1.5">
                      <span className="text-slate-400">Timings & Venue</span>
                      <span className="font-semibold">{ev.time} | {ev.venue}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-100 dark:border-slate-800/85 pb-1.5">
                      <span className="text-slate-400">Coordinator Staff</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-350">{ev.coordinator}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Reserved seats</span>
                      <span className="font-semibold">{ev.registered_count} / {ev.total_seats} booked</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 mt-6 flex justify-between items-center">
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    {ev.registration_fee > 0 ? `Entry: INR ${ev.registration_fee}` : 'Free Entry Registration'}
                  </span>
                  <button 
                    disabled={ev.registered_count >= ev.total_seats}
                    onClick={() => setRegisteringEvent(ev)}
                    className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-brand-600 hover:text-white dark:bg-slate-800 dark:hover:bg-brand-500 text-white text-xs font-bold transition-all disabled:opacity-50"
                  >
                    {ev.registered_count >= ev.total_seats ? 'Fully Booked' : 'Register Seat'}
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-2 text-center py-12 text-slate-400 text-sm">
              No events found matching your filter category or query search.
            </div>
          )}
        </div>
      </section>

      {/* SEAT REGISTRATION MODAL */}
      <AnimatePresence>
        {registeringEvent && (
          <>
            {/* Overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setRegisteringEvent(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50"
            />
            {/* Modal */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2 }}
              className="fixed top-[15%] left-1/2 -translate-x-1/2 w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 z-55 overflow-hidden mx-4 shadow-2xl"
            >
              <div className="flex justify-between items-start pb-3.5 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">Register for Event</h3>
                  <span className="text-xs text-brand-600 dark:text-brand-400 font-semibold">{registeringEvent.title}</span>
                </div>
                <button 
                  onClick={() => {
                    setRegisteringEvent(null);
                    setRegStatus(null);
                  }}
                  className="p-1 rounded-lg text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-950"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleRegisterSubmit} className="space-y-4 mt-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={regForm.name}
                    onChange={e => setRegForm({ ...regForm, name: e.target.value })}
                    placeholder="e.g. Rachel Green"
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={regForm.email}
                      onChange={e => setRegForm({ ...regForm, email: e.target.value })}
                      placeholder="e.g. rachel@example.com"
                      className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={regForm.phone}
                      onChange={e => setRegForm({ ...regForm, phone: e.target.value })}
                      placeholder="e.g. +91 9988776655"
                      className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Department</label>
                    <input
                      type="text"
                      required
                      value={regForm.department}
                      onChange={e => setRegForm({ ...regForm, department: e.target.value })}
                      placeholder="e.g. Computer Science"
                      className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">College Institution</label>
                    <input
                      type="text"
                      required
                      value={regForm.college}
                      onChange={e => setRegForm({ ...regForm, college: e.target.value })}
                      placeholder="e.g. PSGCAS"
                      className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={regSubmitting}
                  className="w-full py-3 bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50 mt-2"
                >
                  <span>{regSubmitting ? 'Registering Seat...' : 'Confirm Registration'}</span>
                  <Ticket className="w-4 h-4" />
                </button>

                {regStatus && (
                  <div className={`p-3.5 rounded-xl text-xs flex items-start space-x-2 border ${
                    regStatus.success 
                      ? 'bg-emerald-50 text-emerald-850 border-emerald-250 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-800' 
                      : 'bg-red-50 text-red-800 border-red-200 dark:bg-red-950/20 dark:text-red-400 dark:border-red-800'
                  }`}>
                    {regStatus.success ? <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" /> : <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />}
                    <span>{regStatus.message}</span>
                  </div>
                )}
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
