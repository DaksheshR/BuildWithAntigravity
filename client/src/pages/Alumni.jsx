import React, { useState } from 'react';
import { Users, GraduationCap, Award, Mail, Search, Check, Send, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Alumni() {
  const [mentorQuery, setMentorQuery] = useState('');
  const [formData, setFormData] = useState({
    name: '', email: '', graduationYear: '', company: '', role: '', isMentor: false
  });
  const [formResponse, setFormResponse] = useState(false);

  const mentors = [
    { name: 'Karthik Ramasamy', batch: 'B.Sc. CS (2012)', company: 'Google Inc.', role: 'Staff Software Architect', domain: 'Tech & AI', location: 'Mountain View, CA' },
    { name: 'Srinidhi Sundar', batch: 'B.Com. PA (2015)', company: 'Goldman Sachs', role: 'VP, Asset Management', domain: 'Fintech & Investment', location: 'London, UK' },
    { name: 'Dr. Ramesh Kumar', batch: 'B.Sc. Physics (2008)', company: 'Stanford University', role: 'Postdoctoral Fellow', domain: 'Academic Research', location: 'Stanford, CA' },
    { name: 'Ananya Govindan', batch: 'M.A. English (2018)', company: 'Tesla Motors', role: 'Lead Technical Writer', domain: 'Product Writing', location: 'Austin, TX' }
  ];

  const filteredMentors = mentors.filter(m => 
    m.name.toLowerCase().includes(mentorQuery.toLowerCase()) || 
    m.domain.toLowerCase().includes(mentorQuery.toLowerCase()) ||
    m.company.toLowerCase().includes(mentorQuery.toLowerCase())
  );

  const handleRegister = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.graduationYear || !formData.company) {
      alert('Please fill in required fields.');
      return;
    }
    setFormResponse(true);
    // Reset form
    setFormData({ name: '', email: '', graduationYear: '', company: '', role: '', isMentor: false });
    setTimeout(() => setFormResponse(false), 5000);
  };

  return (
    <div className="py-12 space-y-20">
      
      {/* Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-bold tracking-widest text-brand-600 dark:text-brand-400 uppercase font-mono">Global Network</span>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl">PSGCAS Alumni Network</h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-xs sm:text-sm leading-relaxed">
          Connect with 45,000+ alumni across Silicon Valley, Wall Street, and top global academic institutions. Register to find mentors or give back.
        </p>
      </section>

      {/* Main Grid: Directory and Registration */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        
        {/* Registration Form (1 Column) */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
          <div className="space-y-1">
            <h2 className="font-display font-bold text-lg flex items-center gap-2">
              <Users className="w-5 h-5 text-brand-600" />
              Alumni Registration
            </h2>
            <p className="text-xs text-slate-400">Join the register registry to keep updated and mentor graduates.</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1.5">Full Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Adithya Kumar"
                className="w-full px-3.5 py-2.5 bg-slate-55 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1.5">Email Address</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                placeholder="e.g. adithya@alumni.com"
                className="w-full px-3.5 py-2.5 bg-slate-55 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1.5">Graduation Year</label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 2018"
                  value={formData.graduationYear}
                  onChange={e => setFormData({ ...formData, graduationYear: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-55 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1.5">Current Company</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Google"
                  value={formData.company}
                  onChange={e => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-55 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1.5">Designation Role</label>
              <input
                type="text"
                placeholder="e.g. Tech Lead"
                value={formData.role}
                onChange={e => setFormData({ ...formData, role: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-55 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-2 pt-1.5">
              <input
                type="checkbox"
                id="isMentor"
                checked={formData.isMentor}
                onChange={e => setFormData({ ...formData, isMentor: e.target.checked })}
                className="rounded text-brand-600 focus:ring-brand-500"
              />
              <label htmlFor="isMentor" className="text-xs text-slate-650 dark:text-slate-350 font-medium">Enroll as Alumni Mentor</label>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-800 dark:hover:bg-slate-700 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <span>Submit Registration</span>
              <Send className="w-4 h-4" />
            </button>

            <AnimatePresence>
              {formResponse && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="p-4 bg-emerald-50 text-emerald-800 border border-emerald-250 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-800 rounded-xl text-xs flex items-center space-x-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Successfully registered! Welcome to the Alumni Network.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>

        {/* Mentors Directory (2 Columns) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/50 dark:border-slate-800">
            <span className="text-xs font-bold font-display text-slate-800 dark:text-slate-200">Find Alumni Mentors</span>
            <div className="relative w-full sm:max-w-xs">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={mentorQuery}
                onChange={e => setMentorQuery(e.target.value)}
                placeholder="Search by company or domain (e.g. Tech)..."
                className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredMentors.length > 0 ? (
              filteredMentors.map((men, idx) => (
                <div 
                  key={idx} 
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-6 rounded-2xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group"
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-display font-bold text-base text-slate-950 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">{men.name}</h3>
                        <span className="text-[10px] text-slate-400 block mt-0.5">Batch: {men.batch}</span>
                      </div>
                      <span className="px-2 py-0.5 bg-brand-50 text-brand-600 dark:bg-brand-950/30 dark:text-brand-400 rounded text-[9px] font-bold uppercase">{men.domain}</span>
                    </div>
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1.5">
                        <span className="text-slate-400">Position</span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200">{men.role}</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1.5">
                        <span className="text-slate-400">Employer</span>
                        <span className="font-bold text-slate-800 dark:text-slate-200">{men.company}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Location</span>
                        <span className="font-semibold text-slate-500 dark:text-slate-400">{men.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 mt-6 flex justify-end">
                    <button 
                      onClick={() => alert(`Connect request sent to ${men.name}. Mentorship invitation pending.`)}
                      className="px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-brand-600 hover:text-white dark:bg-slate-800 dark:hover:bg-brand-500 text-xs font-bold transition-all flex items-center space-x-1"
                    >
                      <span>Connect Mentor</span>
                      <Check className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-2 text-center py-12 text-slate-400 text-sm">
                No mentors found matching query "{mentorQuery}".
              </div>
            )}
          </div>
        </div>

      </section>

    </div>
  );
}
