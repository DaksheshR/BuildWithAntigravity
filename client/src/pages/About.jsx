import React, { useState } from 'react';
import { ShieldCheck, Target, Award, Compass, Eye, Users, ChevronRight, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function About() {
  const [selectedEra, setSelectedEra] = useState(0);

  const eras = [
    { 
      year: '1947', 
      title: 'Founding Year', 
      desc: 'PSG College of Arts and Science was founded by the PSG & Sons Charities Trust under the vision of Sri G.R. Govindarajulu, with the goal of bringing top-tier liberal arts, commerce, and science programs to post-independence South India.',
      milestone: 'Started with 5 departments and 120 students in a temporary building.'
    },
    { 
      year: '1978', 
      title: 'Autonomy Status Granted', 
      desc: 'Recognizing academic excellence, the University Grants Commission (UGC) conferred Autonomy status upon PSGCAS, allowing the college to frame its own futuristic curriculum, conduct exams, and introduce specialized industrial branches.',
      milestone: 'One of the first colleges in Tamil Nadu to receive autonomous status.'
    },
    { 
      year: '2004', 
      title: 'Incubator & ISO Launch', 
      desc: 'Established the GRD Entrepreneurial Development Cell and secured NAAC rating, alongside ISO 9001 certification. Set up collaborations with overseas universities for student exchanges.',
      milestone: 'Introduced computerization of administrative and student evaluation cells.'
    },
    { 
      year: '2026', 
      title: 'AI Era & Global Top 20', 
      desc: 'PSGCAS launched its AI-driven student portals, digital lab credentials, and smart campus IoT integration. We maintain ranking in top colleges of NIRF and A++ rating by NAAC (4th Cycle).',
      milestone: '12,500+ active students, 40+ UG and 30+ PG streams.'
    }
  ];

  const leaders = [
    { name: 'Sri L. Gopalakrishnan', role: 'Managing Trustee, PSG Institutions', bio: 'Directs the philanthropic trust that governs PSG Institutions. Committed to research, infrastructural upgrades, and building partnerships with top Ivy League institutions.', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200' },
    { name: 'Dr. D. Brindha', role: 'Principal, PSGCAS', bio: 'An acclaimed scholar in Biochemistry with 25+ years of academic governance. Leads the strategic transformation of PSGCAS into an AI-powered hub.', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200' },
    { name: 'Dr. T. Kannaian', role: 'Secretary, PSGCAS', bio: 'Manages regulatory compliance, industry integration, and university collaborations. Passionate about bringing coding and AI literacy to non-tech streams.', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200' }
  ];

  return (
    <div className="py-12 space-y-20">
      
      {/* Intro Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-brand-50 text-brand-600 dark:bg-brand-950/40 dark:text-brand-400 text-xs font-semibold">
          <span>Established 1947</span>
        </div>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl">About PSG College of Arts & Science</h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
          PSG College of Arts and Science is an autonomous, premier institution in Coimbatore, India. Backed by the iconic PSG & Sons Charities, we offer an education designed for the challenges of tomorrow.
        </p>
      </section>

      {/* Vision & Mission Cards */}
      <section className="bg-slate-50 dark:bg-slate-950/40 py-16 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Vision */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl">Our Vision</h3>
              <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                To offer value-based, world-class education and training, to foster research, to build global competence, and to prepare youth to lead lives of distinction and social responsibility.
              </p>
            </div>
            <div className="border-t border-slate-100 dark:border-slate-800 mt-6 pt-4 text-xs font-bold text-brand-600 dark:text-brand-400">
              #PSGCASVision
            </div>
          </div>

          {/* Mission */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl">Our Mission</h3>
              <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                We accomplish our vision through an industry-integrated curriculum, promoting startup incubation, engaging in advanced research publishing, maintaining zero-tolerance ethical standards, and implementing AI-assisted smart teaching aids.
              </p>
            </div>
            <div className="border-t border-slate-100 dark:border-slate-800 mt-6 pt-4 text-xs font-bold text-indigo-600 dark:text-indigo-400">
              #PSGCASMission
            </div>
          </div>

        </div>
      </section>

      {/* Interactive History Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold tracking-widest text-brand-600 dark:text-brand-400 uppercase">Legacy</span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl">Our Historical Journey</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left menu selection */}
          <div className="flex lg:flex-col overflow-x-auto gap-2 p-1.5 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-900/50 scrollbar-none shrink-0">
            {eras.map((era, index) => (
              <button
                key={index}
                onClick={() => setSelectedEra(index)}
                className={`w-full text-left px-4 py-3 rounded-lg text-xs font-bold whitespace-nowrap transition-all flex items-center justify-between ${
                  selectedEra === index 
                    ? 'bg-brand-600 text-white shadow-md' 
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900'
                }`}
              >
                <span>{era.year} - {era.title}</span>
                <ChevronRight className="w-4 h-4 hidden lg:inline" />
              </button>
            ))}
          </div>

          {/* Right detail card */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedEra}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.25 }}
                className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6"
              >
                <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-3xl font-display font-extrabold text-brand-600 dark:text-brand-400">{eras[selectedEra].year}</span>
                  <span className="text-xs bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full text-slate-500 font-semibold">{eras[selectedEra].title}</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{eras[selectedEra].desc}</p>
                
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 flex items-start space-x-3">
                  <span className="text-lg">⭐</span>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Core Milestone</span>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">{eras[selectedEra].milestone}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* Leadership Directory */}
      <section className="bg-slate-50 dark:bg-slate-950/40 py-20 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-2">
            <span className="text-xs font-bold tracking-widest text-brand-600 dark:text-brand-400 uppercase">Governance</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl">Executive Leadership</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leaders.map((leader, i) => (
              <div 
                key={i} 
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm flex flex-col hover:shadow-md transition-shadow group"
              >
                <div className="h-44 bg-gradient-to-tr from-brand-900 to-indigo-950 relative flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full border-4 border-white dark:border-slate-900 overflow-hidden shadow-md">
                    <img 
                      src={leader.img} 
                      alt={leader.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </div>
                <div className="p-6 flex-grow flex flex-col justify-between space-y-4 text-center">
                  <div className="space-y-1">
                    <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">{leader.name}</h3>
                    <span className="text-xs text-brand-600 dark:text-brand-400 font-semibold block">{leader.role}</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{leader.bio}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Certifications and Accreditations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold tracking-widest text-brand-600 dark:text-brand-400 uppercase">Accreditation Grid</span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl">Rankings & Quality Standards</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'NIRF Ranking #24', desc: 'Ranked amongst the elite arts/science colleges nationally.', agency: 'Ministry of Education, Govt. of India' },
            { title: 'NAAC A++ Grade', desc: 'Score of 3.68 out of 4.00, proving curricular and teaching quality.', agency: 'NAAC (4th Cycle)' },
            { title: 'ISO 9001:2015', desc: 'Certified quality management procedures across all cells.', agency: 'TUV Rheinland' },
            { title: 'College with Potential for Excellence', desc: 'Granted special research seed support funds.', agency: 'UGC' }
          ].map((item, i) => (
            <div key={i} className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-3 shadow-sm text-center">
              <span className="text-xl">🏆</span>
              <h4 className="font-display font-bold text-sm text-slate-950 dark:text-white">{item.title}</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
              <span className="text-[9px] font-bold text-brand-600 dark:text-brand-400 uppercase block tracking-wider pt-2 border-t border-slate-100 dark:border-slate-800/80">{item.agency}</span>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
