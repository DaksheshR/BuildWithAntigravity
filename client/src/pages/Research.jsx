import React, { useState } from 'react';
import { 
  Atom, BookOpen, Rocket, Award, Lightbulb, 
  MapPin, ShieldCheck, ArrowUpRight, Search, FileText 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Research() {
  const [activeTab, setActiveTab] = useState('STARTUP');

  const tabs = [
    { id: 'STARTUP', name: 'GRD Incubated Startups', icon: Rocket },
    { id: 'LABS', name: 'Advanced Research Labs', icon: Atom },
    { id: 'PUBS', name: 'Publications Directory', icon: BookOpen },
    { id: 'PATENTS', name: 'Patents Gallery', icon: Lightbulb }
  ];

  const startups = [
    { name: 'EcoPack Solutions', founders: 'Rahul S. & team (B.Sc. BioTech)', funding: 'INR 15 Lakhs Seed Fund', desc: 'Developed fully biodegradable packaging material using mushroom mycelium and agricultural waste. Currently piloting with 12 organic stores in Coimbatore.' },
    { name: 'AeroSense Tech', founders: 'Vikram R. (M.Sc. Physics)', funding: 'INR 8 Lakhs Prototype Fund', desc: 'IoT sensor solutions for smart irrigation, integrating soil health metrics with automated drone reporting systems.' },
    { name: 'AdVitals AI', founders: 'Sneha M. & team (B.Sc. CS)', funding: 'Bootstrapped', desc: 'An AI-powered computer vision system analyzing biometric feeds for retail customer heatmapping.' }
  ];

  const labs = [
    { name: 'GRD Central Research Laboratory', field: 'Biotechnology & Chemistry', facility: 'HPLC, Gas Chromatography, PCR, Fluorescent Microscopes' },
    { name: 'IoT & Smart Architectures Lab', field: 'Computer Science & Electronics', facility: 'Raspberry Pi decks, Edge AI accelerators, Robotics rigs, LoRaWAN gateways' },
    { name: 'Digital Humanities Hub', field: 'Languages & Social Sciences', facility: 'Linguistic tagging softwares, premium text analysis APIs, recording studio' }
  ];

  const publications = [
    { title: 'A Novel Mushroom Mycelium Polymer as Bio-Packaging Alternative', journal: 'Journal of Biomaterials Science', author: 'Dr. J. Preethi & Rahul S.', date: 'May 2025' },
    { title: 'Predictive Irrigation using Low-Power Edge Computing Nodes', journal: 'IEEE Sensors Journal', author: 'Dr. K. Arumugam & Vikram R.', date: 'Feb 2026' },
    { title: 'Fintech Adoption across SME clusters: A Blockchain Ledger Approach', journal: 'Global Commerce Review', author: 'Dr. R. Kowsalya', date: 'Nov 2025' }
  ];

  const patents = [
    { number: 'IN-382902-B', title: 'Bio-Polymer Compositions from Agro-waste and Mushroom Mycelium', inventor: 'Dr. J. Preethi & Rahul S.', status: 'Granted (Dec 2025)' },
    { number: 'IN-492041-A', title: 'Intelligent Crop Irrigation Valve Controlled by Edge AI Sensor Clusters', inventor: 'Dr. K. Arumugam & Vikram R.', status: 'Published (Feb 2026)' }
  ];

  return (
    <div className="py-12 space-y-12">
      
      {/* Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-bold tracking-widest text-brand-600 dark:text-brand-400 uppercase">Innovation</span>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl">Research & Incubator Cell</h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-xs sm:text-sm leading-relaxed">
          Driving South India\'s intellectual footprint. We host the GRD Startup Incubator Cell, file patents, publish peer-reviewed papers, and maintain state-of-the-art labs.
        </p>
      </section>

      {/* Categories Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex border-b border-slate-200 dark:border-slate-800 justify-center overflow-x-auto scrollbar-none pb-0.5">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 sm:px-6 py-3.5 border-b-2 font-display font-semibold text-xs sm:text-sm flex items-center space-x-2 shrink-0 transition-all ${
                  activeTab === tab.id 
                    ? 'border-brand-600 text-brand-600 dark:border-brand-400 dark:text-brand-400' 
                    : 'border-transparent text-slate-500 hover:text-slate-850 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Tab Contents wrapper */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            
            {/* INCUBATED STARTUPS */}
            {activeTab === 'STARTUP' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {startups.map((st, idx) => (
                  <div 
                    key={idx} 
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-6 rounded-2xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group"
                  >
                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950/40 dark:text-brand-400 flex items-center justify-center font-bold text-lg">🚀</div>
                        <span className="px-2.5 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-550 dark:text-slate-400 rounded text-[9px] font-bold uppercase">{st.funding}</span>
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-display font-bold text-base text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">{st.name}</h3>
                        <span className="text-[10px] text-slate-400 block font-semibold">Founders: {st.founders}</span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{st.desc}</p>
                    </div>
                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800 mt-6 flex justify-end">
                      <span className="text-[10px] font-bold text-brand-600 dark:text-brand-400 flex items-center gap-1">
                        Incubated Startup Cell <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* RESEARCH LABS */}
            {activeTab === 'LABS' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {labs.map((lab, idx) => (
                  <div 
                    key={idx} 
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-6 rounded-2xl shadow-sm flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">{lab.name}</h3>
                        <span className="text-[9px] bg-indigo-50 text-indigo-600 dark:bg-indigo-950/30 dark:text-indigo-400 px-2 py-0.5 rounded font-bold uppercase">{lab.field}</span>
                      </div>
                      <div className="space-y-2 text-xs">
                        <span className="text-slate-400 block">Core Instruments & Facilities</span>
                        <p className="text-slate-700 dark:text-slate-300 font-semibold leading-relaxed bg-slate-50 dark:bg-slate-950 p-3 rounded-lg border border-slate-100 dark:border-slate-800">{lab.facility}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* PUBLICATIONS */}
            {activeTab === 'PUBS' && (
              <div className="space-y-4 max-w-4xl mx-auto">
                {publications.map((pub, idx) => (
                  <div 
                    key={idx} 
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-brand-500/30 transition-colors"
                  >
                    <div className="space-y-1 flex-grow">
                      <h4 className="font-display font-bold text-sm text-slate-950 dark:text-white leading-tight">{pub.title}</h4>
                      <p className="text-xs text-slate-400">Journal: <span className="font-semibold">{pub.journal}</span> | Authors: {pub.author}</p>
                    </div>
                    <div className="text-left sm:text-right shrink-0">
                      <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-[10px] text-slate-500 rounded font-semibold">{pub.date}</span>
                      <span className="block text-[9px] font-bold text-brand-650 dark:text-brand-400 mt-1 uppercase tracking-widest">Indexed in Scopus / WoS</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* PATENTS GALLERY */}
            {activeTab === 'PATENTS' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {patents.map((pat, idx) => (
                  <div 
                    key={idx} 
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-6 rounded-2xl shadow-sm flex justify-between items-center"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2.5">
                        <Award className="w-5 h-5 text-amber-500" />
                        <span className="text-xs font-mono font-bold text-slate-400">{pat.number}</span>
                      </div>
                      <h3 className="font-display font-bold text-sm text-slate-950 dark:text-white leading-relaxed">{pat.title}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Inventors: <span className="font-semibold">{pat.inventor}</span></p>
                    </div>
                    <span className="px-2.5 py-1 bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 text-[10px] font-bold rounded shrink-0 ml-4">{pat.status}</span>
                  </div>
                ))}
              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </section>

    </div>
  );
}
