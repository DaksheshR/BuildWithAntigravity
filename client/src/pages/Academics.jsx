import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, GraduationCap, Users, Award, BookOpen, ChevronRight, HelpCircle, Mail, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Academics() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('type') || 'UG';
  const [activeTab, setActiveTab] = useState(initialTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [streamFilter, setStreamFilter] = useState('All');

  useEffect(() => {
    const type = searchParams.get('type');
    if (type) {
      setActiveTab(type);
    }
  }, [searchParams]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearchParams({ type: tab });
    setSearchQuery('');
    setStreamFilter('All');
  };

  const streams = ['All', 'Science', 'Computer Science', 'Commerce', 'Arts'];

  const ugCourses = [
    { code: 'CS101', name: 'B.Sc. Computer Science', stream: 'Computer Science', duration: '3 Years (6 Semesters)', eligibility: 'Pass in HSC with Mathematics / Computer Science.', fees: 'INR 45,000 per sem' },
    { code: 'CS102', name: 'B.Sc. Information Technology', stream: 'Computer Science', duration: '3 Years (6 Semesters)', eligibility: 'Pass in HSC with Computer Science / Mathematics / Statistics.', fees: 'INR 42,000 per sem' },
    { code: 'CO201', name: 'B.Com. Professional Accounting', stream: 'Commerce', duration: '3 Years (6 Semesters)', eligibility: 'Pass in HSC with Accountancy, Commerce and Business Maths.', fees: 'INR 50,000 per sem' },
    { code: 'CO202', name: 'B.Com. Corporate Secretaryship', stream: 'Commerce', duration: '3 Years (6 Semesters)', eligibility: 'Pass in HSC with Commerce and Accountancy.', fees: 'INR 40,000 per sem' },
    { code: 'SC301', name: 'B.Sc. Biotechnology', stream: 'Science', duration: '3 Years (6 Semesters)', eligibility: 'Pass in HSC with Biology / Botany / Zoology / Biotechnology.', fees: 'INR 38,000 per sem' },
    { code: 'SC302', name: 'B.Sc. Physics', stream: 'Science', duration: '3 Years (6 Semesters)', eligibility: 'Pass in HSC with Physics, Chemistry and Mathematics.', fees: 'INR 32,000 per sem' },
    { code: 'AR401', name: 'B.A. English Literature', stream: 'Arts', duration: '3 Years (6 Semesters)', eligibility: 'Pass in HSC with English as core subject.', fees: 'INR 28,005 per sem' },
    { code: 'AR402', name: 'B.A. Economics', stream: 'Arts', duration: '3 Years (6 Semesters)', eligibility: 'Pass in HSC with Economics / Commerce / Mathematics.', fees: 'INR 25,000 per sem' }
  ];

  const pgCourses = [
    { code: 'PCS501', name: 'M.Sc. Computer Science', stream: 'Computer Science', duration: '2 Years (4 Semesters)', eligibility: 'B.Sc. CS / B.Sc. IT / BCA with 55% aggregate.', fees: 'INR 55,000 per sem' },
    { code: 'PCO601', name: 'M.Com. International Business', stream: 'Commerce', duration: '2 Years (4 Semesters)', eligibility: 'B.Com. / BBA / BBM with 50% aggregate.', fees: 'INR 60,000 per sem' },
    { code: 'PSC701', name: 'M.Sc. Biotechnology', stream: 'Science', duration: '2 Years (4 Semesters)', eligibility: 'B.Sc. in Biotechnology / Biology / Botany / Chemistry.', fees: 'INR 48,000 per sem' },
    { code: 'PAR801', name: 'M.A. English Literature', stream: 'Arts', duration: '2 Years (4 Semesters)', eligibility: 'B.A. English Literature or any graduation with English support.', fees: 'INR 35,000 per sem' }
  ];

  const departments = [
    { name: 'Department of Computer Science', head: 'Dr. K. Arumugam', staffCount: 22, labsCount: 4 },
    { name: 'Department of Commerce (PA)', head: 'Dr. R. Kowsalya', staffCount: 18, labsCount: 0 },
    { name: 'Department of Biotechnology', head: 'Dr. J. Preethi', staffCount: 14, labsCount: 3 },
    { name: 'Department of English Literature', head: 'Dr. S. Radhakrishnan', staffCount: 19, labsCount: 1 },
    { name: 'Department of Chemistry', head: 'Dr. M. Vidya', staffCount: 15, labsCount: 2 },
    { name: 'Department of Mathematics', head: 'Dr. V. Selvi', staffCount: 16, labsCount: 1 }
  ];

  const facultyList = [
    { name: 'Dr. K. Arumugam', role: 'Professor & Head, Computer Science', qual: 'M.C.A., M.Phil., Ph.D.', email: 'k.arumugam@psgcas.ac.in', research: 'Machine Learning & Cloud Architectures', papers: 38 },
    { name: 'Dr. J. Preethi', role: 'Associate Professor, Biotechnology', qual: 'M.Sc., Ph.D. (IISc)', email: 'j.preethi@psgcas.ac.in', research: 'Molecular Oncology & Nano-therapeutics', papers: 42 },
    { name: 'Dr. S. Radhakrishnan', role: 'Associate Professor, English', qual: 'M.A., M.Phil., Ph.D.', email: 's.radhakrishnan@psgcas.ac.in', research: 'Postcolonial Literature & Digital Humanities', papers: 15 },
    { name: 'Dr. R. Kowsalya', role: 'Assistant Professor, Commerce', qual: 'M.Com., M.Phil., Ph.D., NET', email: 'r.kowsalya@psgcas.ac.in', research: 'FDI, Stock Portfolio, Blockchain Fintech', papers: 24 }
  ];

  const getFilteredCourses = () => {
    const list = activeTab === 'UG' ? ugCourses : pgCourses;
    return list.filter(item => {
      const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.code.toLowerCase().includes(searchQuery.toLowerCase());
      const matchStream = streamFilter === 'All' || item.stream === streamFilter;
      return matchSearch && matchStream;
    });
  };

  const getFilteredDepts = () => {
    return departments.filter(d => d.name.toLowerCase().includes(searchQuery.toLowerCase()) || d.head.toLowerCase().includes(searchQuery.toLowerCase()));
  };

  const getFilteredFaculty = () => {
    return facultyList.filter(f => f.name.toLowerCase().includes(searchQuery.toLowerCase()) || f.research.toLowerCase().includes(searchQuery.toLowerCase()));
  };

  return (
    <div className="py-12 space-y-12">
      
      {/* Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-bold tracking-widest text-brand-600 dark:text-brand-400 uppercase">Academics</span>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl">Programmes & Directories</h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-xs sm:text-sm leading-relaxed">
          PSG College of Arts and Science offers comprehensive Aided and Self-Financed programs. Search programs, explore departments, and look up faculty credentials below.
        </p>
      </section>

      {/* Tabs Control */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex border-b border-slate-200 dark:border-slate-800 justify-center">
          {[
            { id: 'UG', name: 'UG Programmes', icon: GraduationCap },
            { id: 'PG', name: 'PG Programmes', icon: GraduationCap },
            { id: 'DEP', name: 'Departments', icon: BookOpen },
            { id: 'FAC', name: 'Faculty Directory', icon: Users }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`px-4 sm:px-6 py-3.5 border-b-2 font-display font-semibold text-xs sm:text-sm flex items-center space-x-2 transition-all ${
                  activeTab === tab.id 
                    ? 'border-brand-600 text-brand-600 dark:border-brand-400 dark:text-brand-400' 
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="w-4 h-4 hidden sm:inline" />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Tab Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Search and Stream Filter controls (only for UG/PG/DEP/FAC) */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-8 bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/50 dark:border-slate-800">
          
          {/* Search box */}
          <div className="relative w-full sm:max-w-xs">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${activeTab === 'DEP' ? 'departments' : activeTab === 'FAC' ? 'faculty' : 'courses'}...`}
              className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
            />
          </div>

          {/* Stream Filter (only for UG/PG courses) */}
          {(activeTab === 'UG' || activeTab === 'PG') && (
            <div className="flex flex-wrap gap-1.5 justify-center sm:justify-end">
              {streams.map(str => (
                <button
                  key={str}
                  onClick={() => setStreamFilter(str)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                    streamFilter === str 
                      ? 'bg-brand-600 text-white shadow-sm' 
                      : 'bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {str}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Dynamic content area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + streamFilter + searchQuery}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {/* UG & PG PROGRAMMES */}
            {(activeTab === 'UG' || activeTab === 'PG') && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {getFilteredCourses().length > 0 ? (
                  getFilteredCourses().map((course, idx) => (
                    <div 
                      key={idx} 
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-6 rounded-2xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group"
                    >
                      <div className="space-y-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[10px] font-bold text-slate-400 font-mono block uppercase">{course.code}</span>
                            <h3 className="font-display font-bold text-base mt-0.5 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">{course.name}</h3>
                          </div>
                          <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded text-[9px] font-bold uppercase">{course.stream}</span>
                        </div>
                        <div className="space-y-2 text-xs">
                          <div className="flex justify-between border-b border-slate-100 dark:border-slate-800/80 pb-1.5">
                            <span className="text-slate-400">Duration</span>
                            <span className="font-semibold">{course.duration}</span>
                          </div>
                          <div className="flex flex-col space-y-1">
                            <span className="text-slate-400">Eligibility Criteria</span>
                            <p className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed bg-slate-50 dark:bg-slate-950 p-2.5 rounded-lg border border-slate-100 dark:border-slate-800">{course.eligibility}</p>
                          </div>
                        </div>
                      </div>
                      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 mt-6 flex justify-between items-center">
                        <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">{course.fees}</span>
                        <Link 
                          to="/admissions" 
                          className="px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-brand-600 hover:text-white dark:bg-slate-800 dark:hover:bg-brand-500 text-xs font-bold transition-all flex items-center space-x-1"
                        >
                          <span>Apply Online</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-2 text-center py-12 text-slate-400 text-sm">
                    No programs matched your filters. Try adjusting search or select another stream.
                  </div>
                )}
              </div>
            )}

            {/* DEPARTMENTS */}
            {activeTab === 'DEP' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {getFilteredDepts().length > 0 ? (
                  getFilteredDepts().map((dept, idx) => (
                    <div 
                      key={idx} 
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="space-y-4">
                        <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">{dept.name}</h3>
                        <div className="space-y-2.5 text-xs text-slate-500 dark:text-slate-400">
                          <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1.5">
                            <span>Head of Department</span>
                            <span className="font-bold text-slate-800 dark:text-slate-200">{dept.head}</span>
                          </div>
                          <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1.5">
                            <span>Active Faculty</span>
                            <span className="font-semibold text-slate-800 dark:text-slate-200">{dept.staffCount} Members</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Research Laboratories</span>
                            <span className="font-semibold text-slate-800 dark:text-slate-200">{dept.labsCount > 0 ? `${dept.labsCount} Labs` : 'None'}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-3 text-center py-12 text-slate-400 text-sm">
                    No departments found matching "{searchQuery}".
                  </div>
                )}
              </div>
            )}

            {/* FACULTY DIRECTORY */}
            {activeTab === 'FAC' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {getFilteredFaculty().length > 0 ? (
                  getFilteredFaculty().map((fac, idx) => (
                    <div 
                      key={idx} 
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-6 rounded-2xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group"
                    >
                      <div className="space-y-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">{fac.name}</h3>
                            <span className="text-xs text-brand-600 dark:text-brand-400 font-semibold">{fac.role}</span>
                          </div>
                          <span className="px-2 py-0.5 bg-brand-50 text-brand-600 dark:bg-brand-950/30 dark:text-brand-400 rounded text-[9px] font-bold">{fac.qual}</span>
                        </div>
                        <div className="space-y-2 text-xs leading-relaxed">
                          <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-2">
                            <Mail className="w-3.5 h-3.5 text-slate-400" />
                            <span>{fac.email}</span>
                          </div>
                          <div className="space-y-1">
                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Core Research Area</span>
                            <p className="text-slate-700 dark:text-slate-300 font-medium">{fac.research}</p>
                          </div>
                        </div>
                      </div>
                      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 mt-6 flex justify-between items-center text-xs text-slate-400 font-semibold">
                        <span>Publications Count</span>
                        <span className="text-brand-600 dark:text-brand-400 font-bold">{fac.papers} Journals Indexed</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-2 text-center py-12 text-slate-400 text-sm">
                    No faculty profile matches query "{searchQuery}".
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

      </section>

    </div>
  );
}
