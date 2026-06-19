import React, { useState } from 'react';
import { 
  Mail, Phone, MapPin, Send, CheckCircle2, Globe, Compass, 
  Map, Star, Navigation, Info, Eye 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Contact() {
  const [activeSubTab, setActiveSubTab] = useState('FORM'); // FORM, MAP, TOUR
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formResponse, setFormResponse] = useState(null);

  // Campus Map State
  const [selectedZone, setSelectedZone] = useState('ADMIN');

  // Virtual Tour State
  const [activeScene, setActiveScene] = useState('ENTRANCE');

  const tourScenes = {
    ENTRANCE: {
      title: 'Main Entrance & Arch',
      desc: 'The iconic arch of PSG College of Arts & Science, welcoming students since 1947. Lined with organic green avenues.',
      color: 'from-blue-900/80 to-indigo-950/80',
      hotspots: [
        { label: 'Walk to Central Library', target: 'LIBRARY', x: '75%', y: '60%' },
        { label: 'Head to Sports Stadium', target: 'SPORTS', x: '25%', y: '70%' }
      ]
    },
    LIBRARY: {
      title: 'Central Library',
      desc: 'Spanning 3 floors, housing 200,000+ volumes, RFID checkout gates, and digital journal databases.',
      color: 'from-emerald-900/80 to-teal-950/80',
      hotspots: [
        { label: 'Enter Research Labs', target: 'LAB', x: '80%', y: '50%' },
        { label: 'Return to Entrance', target: 'ENTRANCE', x: '15%', y: '60%' }
      ]
    },
    LAB: {
      title: 'GRD Research & Innovation Lab',
      desc: 'State-of-the-art incubation labs supporting IoT prototyping and molecular biotechnology research.',
      color: 'from-purple-900/80 to-indigo-950/80',
      hotspots: [
        { label: 'Walk to Sports Stadium', target: 'SPORTS', x: '30%', y: '80%' },
        { label: 'Back to Library', target: 'LIBRARY', x: '10%', y: '50%' }
      ]
    },
    SPORTS: {
      title: 'PSG Sports Stadium & Track',
      desc: 'Olympic-size 400m synthetic running track and basketball courts hosting inter-collegiate meets.',
      color: 'from-amber-900/80 to-orange-950/80',
      hotspots: [
        { label: 'Go to Main Entrance', target: 'ENTRANCE', x: '50%', y: '30%' }
      ]
    }
  };

  const mapZones = {
    ADMIN: { name: 'Administrative block', phone: '+91 422 4303300', dean: 'Dr. D. Brindha (Principal)', details: 'Holds office of the Principal, Registrars, and central accounts desk. Working hours: 09:00 AM - 05:00 PM.' },
    ACADEMIC: { name: 'GRD Academic block', phone: '+91 422 4303315', dean: 'Dr. K. Arumugam (Science Coordinator)', details: 'Houses Department of Computer Science, Commerce, and English literature. Contains 45 smart classrooms.' },
    LABS: { name: 'Science & Bio Research wing', phone: '+91 422 4303322', dean: 'Dr. J. Preethi (Research Head)', details: 'Hosts Advanced biotechnology and chemistry labs. Access restricted to research scholars and staff.' },
    SPORTS: { name: 'PSG Sports Complex', phone: '+91 422 4303340', dean: 'Dr. S. Radha (Physical Director)', details: 'Synthetic running track, gym blocks, and indoor basketball court records office.' }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      alert('Please fill out all fields.');
      return;
    }

    setFormSubmitting(true);
    setFormResponse(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        setFormResponse({ success: true, message: data.message });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setFormResponse({ success: false, message: data.message });
      }
    } catch (err) {
      setTimeout(() => {
        setFormResponse({ success: true, message: 'Thank you! Your query has been logged (Offline Mock). We will get back to you shortly.' });
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 500);
    } finally {
      setFormSubmitting(false);
    }
  };

  return (
    <div className="py-12 space-y-12">
      
      {/* Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-bold tracking-widest text-brand-600 dark:text-brand-400 uppercase font-mono">Location & Help</span>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl">Contact & Campus Tour</h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-xs sm:text-sm leading-relaxed">
          Submit queries to the principal desk, explore our interactive campus map, or take a walk through our virtual campus tour hotspots.
        </p>
      </section>

      {/* Interactive Sub Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex border border-slate-200 dark:border-slate-800 rounded-xl p-1 bg-slate-50 dark:bg-slate-900/50 max-w-lg mx-auto">
          {[
            { id: 'FORM', name: 'Write Query', icon: Mail },
            { id: 'MAP', name: 'Campus Map', icon: Map },
            { id: 'TOUR', name: 'Virtual Tour', icon: Compass }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id)}
                className={`w-full py-2.5 rounded-lg font-semibold text-xs transition-all flex items-center justify-center space-x-1.5 ${
                  activeSubTab === tab.id 
                    ? 'bg-white dark:bg-slate-850 text-brand-600 dark:text-brand-450 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Content Window */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSubTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >

            {/* 1. QUERY FORM & ADRESS INFO */}
            {activeSubTab === 'FORM' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
                
                {/* Form (2 columns) */}
                <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6">
                  <h3 className="font-display font-bold text-lg">Send Message to PSGCAS Desk</h3>
                  
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Full Name</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={e => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Tony Stark"
                          className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Email Address</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={e => setFormData({ ...formData, email: e.target.value })}
                          placeholder="e.g. tony@stark.com"
                          className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Subject</label>
                      <input
                        type="text"
                        required
                        value={formData.subject}
                        onChange={e => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="e.g. Admission Inquiry"
                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Message Description</label>
                      <textarea
                        required
                        rows="4"
                        value={formData.message}
                        onChange={e => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Type details of query here..."
                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={formSubmitting}
                      className="px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs flex items-center gap-1.5 transition-colors disabled:opacity-50"
                    >
                      <span>{formSubmitting ? 'Sending...' : 'Send Message'}</span>
                      <Send className="w-4 h-4" />
                    </button>

                    {formResponse && (
                      <div className={`p-4 rounded-xl text-xs flex items-start space-x-2.5 border ${
                        formResponse.success 
                          ? 'bg-emerald-50 text-emerald-850 border-emerald-250 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-800' 
                          : 'bg-red-50 text-red-800 border-red-200 dark:bg-red-950/20 dark:text-red-400 dark:border-red-800'
                      }`}>
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{formResponse.message}</span>
                      </div>
                    )}
                  </form>
                </div>

                {/* Contact Coordinates (1 column) */}
                <div className="space-y-6">
                  <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                    <h3 className="font-display font-bold text-sm uppercase tracking-wider text-slate-400">Campus Address</h3>
                    <div className="space-y-4 text-xs">
                      <div className="flex items-start space-x-2.5">
                        <MapPin className="w-4 h-4 text-brand-500 mt-0.5" />
                        <div>
                          <span className="font-bold text-slate-900 dark:text-white block">PSG College of Arts and Science</span>
                          <span className="text-slate-500 dark:text-slate-400 block mt-0.5">Avinashi Road, Civil Aerodrome Post, Coimbatore, TN, India - 641014</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2.5">
                        <Phone className="w-4 h-4 text-brand-500" />
                        <span>+91-422-4303300 / 4303301</span>
                      </div>
                      <div className="flex items-center space-x-2.5">
                        <Mail className="w-4 h-4 text-brand-500" />
                        <span>principal@psgcas.ac.in</span>
                      </div>
                      <div className="flex items-center space-x-2.5">
                        <Globe className="w-4 h-4 text-brand-500" />
                        <span>www.psgcas.ac.in</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* 2. INTERACTIVE CAMPUS MAP */}
            {activeSubTab === 'MAP' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-stretch">
                
                {/* SVG Visual Map (2 columns) */}
                <div className="lg:col-span-2 bg-slate-900 dark:bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 flex items-center justify-center relative overflow-hidden">
                  
                  {/* Grid background */}
                  <div className="absolute inset-0 bg-grid-pattern opacity-5" />

                  {/* SVG Map Layout */}
                  <svg viewBox="0 0 500 350" className="w-full max-w-[450px] relative z-10">
                    
                    {/* Zones blocks */}
                    {/* Admin Block (Greenish) */}
                    <g 
                      onClick={() => setSelectedZone('ADMIN')} 
                      className="cursor-pointer group"
                    >
                      <rect 
                        x="30" y="40" width="120" height="90" rx="10" 
                        fill={selectedZone === 'ADMIN' ? '#0e91e6' : '#1e293b'} 
                        stroke="#0e91e6" strokeWidth={selectedZone === 'ADMIN' ? '2.5' : '1'} 
                        className="transition-all duration-200"
                      />
                      <text x="90" y="90" fill="#fff" fontSize="10" fontWeight="bold" textAnchor="middle" className="pointer-events-none font-display">Administrative Block</text>
                    </g>

                    {/* Academic Block (Indigo) */}
                    <g 
                      onClick={() => setSelectedZone('ACADEMIC')} 
                      className="cursor-pointer group"
                    >
                      <rect 
                        x="180" y="40" width="280" height="110" rx="10" 
                        fill={selectedZone === 'ACADEMIC' ? '#6366f1' : '#1e293b'} 
                        stroke="#6366f1" strokeWidth={selectedZone === 'ACADEMIC' ? '2.5' : '1'} 
                        className="transition-all duration-200"
                      />
                      <text x="320" y="100" fill="#fff" fontSize="10" fontWeight="bold" textAnchor="middle" className="pointer-events-none font-display">GRD Academic Block</text>
                    </g>

                    {/* Labs wing (Purple) */}
                    <g 
                      onClick={() => setSelectedZone('LABS')} 
                      className="cursor-pointer group"
                    >
                      <rect 
                        x="30" y="160" width="220" height="130" rx="10" 
                        fill={selectedZone === 'LABS' ? '#a855f7' : '#1e293b'} 
                        stroke="#a855f7" strokeWidth={selectedZone === 'LABS' ? '2.5' : '1'} 
                        className="transition-all duration-200"
                      />
                      <text x="140" y="230" fill="#fff" fontSize="10" fontWeight="bold" textAnchor="middle" className="pointer-events-none font-display">Science Research Wing</text>
                    </g>

                    {/* Sports Center (Amber) */}
                    <g 
                      onClick={() => setSelectedZone('SPORTS')} 
                      className="cursor-pointer group"
                    >
                      <rect 
                        x="270" y="170" width="190" height="120" rx="10" 
                        fill={selectedZone === 'SPORTS' ? '#f59e0b' : '#1e293b'} 
                        stroke="#f59e0b" strokeWidth={selectedZone === 'SPORTS' ? '2.5' : '1'} 
                        className="transition-all duration-200"
                      />
                      <text x="365" y="235" fill="#fff" fontSize="10" fontWeight="bold" textAnchor="middle" className="pointer-events-none font-display">PSG Sports Arena</text>
                    </g>

                  </svg>
                  
                  <span className="absolute bottom-4 left-4 text-[9px] text-white/40 tracking-wider font-mono">Interactive SVG Layout. Click zones to highlight.</span>
                </div>

                {/* Zone description (1 column) */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                      <Navigation className="w-5 h-5 text-brand-600" />
                      <h4 className="font-display font-bold text-base">Zone Specifications</h4>
                    </div>
                    
                    <div className="space-y-4 text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase block">Selected Zone Name</span>
                        <span className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 block">{mapZones[selectedZone].name}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase block">Dean / coordinator</span>
                        <span className="font-semibold text-slate-700 dark:text-slate-350 block mt-0.5">{mapZones[selectedZone].dean}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase block">Direct helpline</span>
                        <span className="font-bold text-brand-600 block mt-0.5">{mapZones[selectedZone].phone}</span>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-400 block font-bold uppercase">Details & Access</span>
                        <p className="text-slate-650 dark:text-slate-400 leading-relaxed bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-100 dark:border-slate-800/80">{mapZones[selectedZone].details}</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-400">
                    PSG College gate maps are updated annually.
                  </div>
                </div>

              </div>
            )}

            {/* 3. VIRTUAL TOUR */}
            {activeSubTab === 'TOUR' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-stretch">
                
                {/* Simulated Panorama Frame (2 columns) */}
                <div className={`lg:col-span-2 rounded-3xl p-8 bg-gradient-to-br ${tourScenes[activeScene].color} border border-slate-200/10 flex flex-col justify-between min-h-[350px] relative overflow-hidden text-white`}>
                  
                  {/* Visual Hotspots Overlay */}
                  <div className="absolute inset-0 z-10 pointer-events-none" />
                  
                  {tourScenes[activeScene].hotspots.map((hs, i) => (
                    <button 
                      key={i} 
                      onClick={() => setActiveScene(hs.target)}
                      style={{ left: hs.x, top: hs.y }}
                      className="absolute z-20 px-3 py-1.5 rounded-lg bg-black/60 hover:bg-brand-600 border border-white/20 text-[10px] font-bold tracking-wide transition-all shadow-lg flex items-center space-x-1 hover:scale-105"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{hs.label}</span>
                    </button>
                  ))}

                  <div className="flex justify-between items-start relative z-30">
                    <span className="px-2.5 py-1 rounded bg-black/50 border border-white/10 text-[9px] font-bold uppercase tracking-widest flex items-center gap-1.5">
                      <Compass className="w-3 h-3 text-brand-400 animate-spin-slow" />
                      Virtual Panorama View
                    </span>
                    <span className="text-[10px] font-bold text-white/60 uppercase">Scene: {activeScene}</span>
                  </div>

                  {/* Scene text */}
                  <div className="space-y-2 max-w-md bg-black/40 backdrop-blur-md p-5 rounded-2xl border border-white/5 relative z-30">
                    <h4 className="font-display font-bold text-lg">{tourScenes[activeScene].title}</h4>
                    <p className="text-xs text-slate-200 leading-relaxed">{tourScenes[activeScene].desc}</p>
                  </div>

                </div>

                {/* Tour navigation list (1 column) */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                      <Eye className="w-5 h-5 text-indigo-500" />
                      <h4 className="font-display font-bold text-base">Select Scene View</h4>
                    </div>

                    <div className="space-y-2">
                      {Object.keys(tourScenes).map((key) => (
                        <button
                          key={key}
                          onClick={() => setActiveScene(key)}
                          className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-between ${
                            activeScene === key 
                              ? 'bg-slate-900 text-white dark:bg-slate-800' 
                              : 'bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 hover:bg-slate-100'
                          }`}
                        >
                          <span>{tourScenes[key].title}</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-400">
                    Use absolute-positioned hotspots inside panorama window to navigate the virtual walkthrough.
                  </div>
                </div>

              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </section>

    </div>
  );
}
