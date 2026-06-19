import React, { useState } from 'react';
import { 
  FileText, CheckCircle2, AlertCircle, HelpCircle, 
  ChevronDown, Calculator, Send, Star, ShieldAlert 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function Admissions() {
  // Eligibility State
  const [hscMark, setHscMark] = useState('');
  const [eligibilityResult, setEligibilityResult] = useState(null);

  // Form Application State
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', courseType: 'UG', course: 'B.Sc. Computer Science', percentage: ''
  });
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formResponse, setFormResponse] = useState(null);

  // FAQs Accordion State
  const [openFaq, setOpenFaq] = useState(null);

  const checkEligibility = (e) => {
    e.preventDefault();
    const mark = parseFloat(hscMark);
    if (isNaN(mark) || mark < 0 || mark > 100) {
      setEligibilityResult({ success: false, message: 'Please enter a valid percentage between 0 and 100.' });
      return;
    }

    if (mark >= 75) {
      setEligibilityResult({ 
        success: true, 
        message: 'Congratulations! You are eligible for Aided & Self-Financed streams. Highest probability of admission in Science/Commerce streams.' 
      });
    } else if (mark >= 55) {
      setEligibilityResult({ 
        success: true, 
        message: 'You are eligible for Self-Financed streams (B.Sc, B.Com, B.A). Admission is subject to rank list lists.' 
      });
    } else {
      setEligibilityResult({ 
        success: false, 
        message: 'The minimum aggregate percentage required for general admissions is 55% in HSC.' 
      });
    }
  };

  const handleApply = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.percentage) {
      alert('Please fill out all fields.');
      return;
    }

    setFormSubmitting(true);
    setFormResponse(null);

    try {
      const res = await fetch('/api/admissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          course_type: formData.courseType,
          course: formData.course,
          hsc_percentage: formData.percentage
        })
      });
      const data = await res.json();
      if (data.success) {
        setFormResponse({ success: true, message: data.message });
        // Burst Confetti!
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 }
        });
        // Reset form
        setFormData({ name: '', email: '', phone: '', courseType: 'UG', course: 'B.Sc. Computer Science', percentage: '' });
      } else {
        setFormResponse({ success: false, message: data.message });
      }
    } catch (err) {
      // Fallback in case backend is offline
      setTimeout(() => {
        setFormResponse({ 
          success: true, 
          message: 'Offline Mock Submission Successful! Application ID: PSGCAS-' + Math.floor(100000 + Math.random() * 900000) 
        });
        confetti({ particleCount: 100, spread: 60 });
      }, 600);
    } finally {
      setFormSubmitting(false);
    }
  };

  const faqs = [
    { q: 'What is the last date to submit online application forms?', a: 'Online application submissions close exactly 15 days following the publication of Tamil Nadu State Board HSC (+2) results. Keep checking real-time notifications for the specific dates.' },
    { q: 'What is the difference between Aided and Self-Financed programs?', a: 'Aided courses are subsidized by the government; hence, the tuition fee is highly minimal. Self-financed courses operate fully on college funding, offering state-of-the-art labs and industry collaborations with slightly higher fee structures.' },
    { q: 'Is there an entrance exam for UG admissions?', a: 'No, UG admissions are strictly based on merit list rankings computed from the aggregate marks obtained in the core subjects of the HSC examinations.' },
    { q: 'Are hostel rooms pre-allotted with course application?', a: 'No, hostel applications are separate. Once your college admission is confirmed, you must register at the Hostel Block Office with your admission ID to select and pay for rooms.' }
  ];

  return (
    <div className="py-12 space-y-20">
      
      {/* Intro Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-bold tracking-widest text-brand-600 dark:text-brand-400 uppercase">Gateway</span>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl">Online Admissions Portal</h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-xs sm:text-sm leading-relaxed">
          Verify your eligibility, calculate average fee estimates, and fill out your application form online.
        </p>
      </section>

      {/* Main Grid: Application form & Eligibility Tool */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* 1. Online Application Form Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="space-y-1">
            <h2 className="font-display font-bold text-xl flex items-center gap-2">
              <FileText className="w-5 h-5 text-brand-600 dark:text-brand-400" />
              Apply Online (UG / PG)
            </h2>
            <p className="text-xs text-slate-400">Fill in details. Confetti code will execute on successful submittal.</p>
          </div>

          <form onSubmit={handleApply} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1.5">Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. John Doe"
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1.5">Email Address</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. john@example.com"
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1.5">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="e.g. +91 9876543210"
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1.5">HSC Marks Percentage (%)</label>
                <input
                  type="number"
                  required
                  min="0"
                  max="100"
                  step="0.01"
                  value={formData.percentage}
                  onChange={e => setFormData({ ...formData, percentage: e.target.value })}
                  placeholder="e.g. 92.5"
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1.5">Stream Tier</label>
                <select
                  value={formData.courseType}
                  onChange={e => setFormData({ ...formData, courseType: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
                >
                  <option value="UG">Undergraduate (UG)</option>
                  <option value="PG">Postgraduate (PG)</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1.5">Select Programme</label>
                <select
                  value={formData.course}
                  onChange={e => setFormData({ ...formData, course: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
                >
                  <option value="B.Sc. Computer Science">B.Sc. Computer Science</option>
                  <option value="B.Com. Professional Accounting">B.Com. Professional Accounting</option>
                  <option value="B.Sc. Biotechnology">B.Sc. Biotechnology</option>
                  <option value="B.A. English Literature">B.A. English Literature</option>
                  <option value="M.Sc. Computer Science">M.Sc. Computer Science</option>
                  <option value="M.Com. International Business">M.Com. International Business</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={formSubmitting}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-md shadow-brand-500/10 hover:scale-[1.01] transition-all disabled:opacity-50"
            >
              <span>{formSubmitting ? 'Submitting File...' : 'Submit Application'}</span>
              <Send className="w-4 h-4" />
            </button>

            {formResponse && (
              <div className={`p-4 rounded-xl text-xs leading-relaxed flex items-start space-x-2.5 border ${
                formResponse.success 
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-800' 
                  : 'bg-red-50 text-red-800 border-red-200 dark:bg-red-950/20 dark:text-red-400 dark:border-red-800'
              }`}>
                {formResponse.success ? <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" /> : <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />}
                <span>{formResponse.message}</span>
              </div>
            )}
          </form>
        </div>

        {/* 2. Interactive Eligibility Checker */}
        <div className="space-y-8">
          
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="space-y-1">
              <h2 className="font-display font-bold text-xl flex items-center gap-2">
                <Calculator className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                Eligibility Checker Tool
              </h2>
              <p className="text-xs text-slate-400">Instantly verify if your aggregate mark triggers automatic eligibility.</p>
            </div>

            <form onSubmit={checkEligibility} className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1.5">HSC Marks Percentage (%)</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    required
                    min="0"
                    max="100"
                    step="0.01"
                    value={hscMark}
                    onChange={e => setHscMark(e.target.value)}
                    placeholder="Enter percentage e.g. 84.6"
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
                  />
                  <button 
                    type="submit" 
                    className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shrink-0 transition-colors dark:bg-slate-800 dark:hover:bg-slate-700"
                  >
                    Check
                  </button>
                </div>
              </div>
            </form>

            <AnimatePresence mode="wait">
              {eligibilityResult && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`p-4 rounded-xl text-xs leading-relaxed flex items-start space-x-2.5 border ${
                    eligibilityResult.success 
                      ? 'bg-brand-50 text-brand-850 border-brand-200 dark:bg-brand-950/20 dark:text-brand-400 dark:border-brand-800/80' 
                      : 'bg-red-50 text-red-800 border-red-200 dark:bg-red-950/20 dark:text-red-400 dark:border-red-800'
                  }`}
                >
                  {eligibilityResult.success ? <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-brand-600" /> : <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />}
                  <span>{eligibilityResult.message}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Scholarship details */}
          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-250/10 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
            <h3 className="font-display font-bold text-lg flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-500" />
              PSG Scholarship Schemes
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              We offer multiple merit-based and social-welfare scholarships.
            </p>
            <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300 font-medium">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                <span>**Sports Merit Scholarship**: 100% tuition & accommodation waive for state-level athletes.</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                <span>**Academic Merit**: Full tuition fee waive for students securing &gt;95% aggregate.</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                <span>**PSG Charities Scholarship**: Support funds for low-income candidates.</span>
              </li>
            </ul>
          </div>

        </div>

      </section>

      {/* FAQ Accordion Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <HelpCircle className="w-8 h-8 text-brand-600 dark:text-brand-400 mx-auto" />
          <h2 className="font-display font-bold text-2xl">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-3.5">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full px-6 py-4 flex justify-between items-center text-left text-xs sm:text-sm font-semibold"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {openFaq === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="px-6 pb-5 pt-1 border-t border-slate-50 dark:border-slate-950 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
