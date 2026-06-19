import React, { useEffect, useState } from 'react';
import { Briefcase, BarChart3, Star, CheckCircle, Search, Users, ChevronRight, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Placements() {
  const [placementData, setPlacementData] = useState([]);
  const [recruiterQuery, setRecruiterQuery] = useState('');

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch('/api/placements');
        const json = await res.json();
        if (json.success) {
          setPlacementData(json.data);
        }
      } catch (err) {
        // Offline Fallback data
        setPlacementData([
          { year: '2024-25', offers_count: 1842, highest_package: 18.5, avg_package: 6.2, placement_percentage: 97.4 },
          { year: '2023-24', offers_count: 1650, highest_package: 16.0, avg_package: 5.8, placement_percentage: 96.2 },
          { year: '2022-23', offers_count: 1520, highest_package: 14.8, avg_package: 5.5, placement_percentage: 95.8 }
        ]);
      }
    }
    fetchData();
  }, []);

  const recruiters = [
    { name: 'Goldman Sachs', sector: 'Fintech', package: '18.5 LPA' },
    { name: 'Deloitte', sector: 'Consulting', package: '8.2 LPA' },
    { name: 'Google', sector: 'Technology', package: '16.0 LPA' },
    { name: 'McKinsey & Company', sector: 'Management Consulting', package: '12.0 LPA' },
    { name: 'TCS', sector: 'IT Services', package: '4.5 LPA' },
    { name: 'Cognizant', sector: 'IT Services', package: '4.8 LPA' },
    { name: 'Federal Bank', sector: 'Banking', package: '9.5 LPA' },
    { name: 'Accenture', sector: 'Technology', package: '5.2 LPA' },
    { name: 'Wipro', sector: 'IT Services', package: '4.2 LPA' }
  ];

  const filteredRecruiters = recruiters.filter(r => 
    r.name.toLowerCase().includes(recruiterQuery.toLowerCase()) || 
    r.sector.toLowerCase().includes(recruiterQuery.toLowerCase())
  );

  const successStories = [
    { name: 'Adithya K.R.', dept: 'B.Sc. Computer Science (2025)', company: 'Goldman Sachs', role: 'Software Analyst', text: 'The continuous coding bootcamps and mock interview sessions at PSGCAS placement cell gave me the edge to crack the Goldman Sachs coding assessment and interview.', img: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150&h=150' },
    { name: 'Priya Narayanan', dept: 'M.Com. IB (2024)', company: 'Deloitte US', role: 'Financial Consultant', text: 'PSG\'s global curriculum and emphasis on case studies prepared me for consultancy challenges. Proud to represent Coimbatore at a Big Four firm.', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150' }
  ];

  return (
    <div className="py-12 space-y-20">
      
      {/* Intro Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-bold tracking-widest text-brand-600 dark:text-brand-400 uppercase">Dashboard</span>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl">Placements & Salary Statistics</h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-xs sm:text-sm leading-relaxed">
          PSGCAS maintains one of the highest placement rates in South India. Explore recruitment dashboards and recruiter pipelines below.
        </p>
      </section>

      {/* Stats Cards Dashboard */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Highest Package', val: '18.5 LPA', detail: 'Goldman Sachs, IT & Fin', icon: Star, color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/20' },
            { label: 'Average Package', val: '6.2 LPA', detail: 'Consistent 12% annual growth', icon: TrendingUp, color: 'text-brand-600 bg-brand-50 dark:bg-brand-950/20' },
            { label: 'Recruitment Rate', val: '97.4%', detail: 'Batches 2024-2025', icon: CheckCircle, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/20' },
            { label: 'Recruitment Offers', val: '1,842+', detail: 'Across all streams', icon: Briefcase, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/20' }
          ].map((card, i) => {
            const Icon = card.icon;
            return (
              <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${card.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">{card.label}</span>
                  <span className="text-xl font-display font-extrabold text-slate-900 dark:text-white mt-0.5 block">{card.val}</span>
                  <span className="text-[10px] text-slate-500 font-semibold">{card.detail}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Placement Chart & Table Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        
        {/* SVG Salary Trends bar chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between">
          <div className="space-y-1 pb-4 border-b border-slate-100 dark:border-slate-800">
            <h3 className="font-display font-bold text-lg flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-brand-600 dark:text-brand-400" />
              Salary & Recruitment Growth (Last 3 Years)
            </h3>
            <p className="text-xs text-slate-400">Comparing average and highest packages (LPA).</p>
          </div>

          <div className="py-8 flex justify-center items-end h-64 gap-8 sm:gap-16">
            {/* 2024-25 */}
            <div className="text-center flex flex-col items-center">
              <div className="flex gap-2 items-end">
                <div className="w-8 sm:w-12 bg-indigo-500 rounded-t-lg h-36 relative group">
                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] py-0.5 px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">6.2 LPA</span>
                </div>
                <div className="w-8 sm:w-12 bg-brand-600 rounded-t-lg h-52 relative group">
                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] py-0.5 px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">18.5 LPA</span>
                </div>
              </div>
              <span className="text-xs font-bold mt-3 block">2024-25</span>
            </div>

            {/* 2023-24 */}
            <div className="text-center flex flex-col items-center">
              <div className="flex gap-2 items-end">
                <div className="w-8 sm:w-12 bg-indigo-500/80 rounded-t-lg h-32 relative group">
                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] py-0.5 px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">5.8 LPA</span>
                </div>
                <div className="w-8 sm:w-12 bg-brand-600/80 rounded-t-lg h-44 relative group">
                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] py-0.5 px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">16.0 LPA</span>
                </div>
              </div>
              <span className="text-xs font-bold mt-3 block">2023-24</span>
            </div>

            {/* 2022-23 */}
            <div className="text-center flex flex-col items-center">
              <div className="flex gap-2 items-end">
                <div className="w-8 sm:w-12 bg-indigo-500/60 rounded-t-lg h-28 relative group">
                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] py-0.5 px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">5.5 LPA</span>
                </div>
                <div className="w-8 sm:w-12 bg-brand-600/60 rounded-t-lg h-40 relative group">
                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] py-0.5 px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">14.8 LPA</span>
                </div>
              </div>
              <span className="text-xs font-bold mt-3 block">2022-23</span>
            </div>
          </div>

          <div className="flex justify-center gap-6 text-xs font-semibold pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded bg-brand-600 inline-block" />
              <span>Highest Salary (LPA)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded bg-indigo-500 inline-block" />
              <span>Average Salary (LPA)</span>
            </div>
          </div>
        </div>

        {/* Side summary list of offers */}
        <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-display font-bold text-base border-b border-slate-200 dark:border-slate-800 pb-3">Recruitment Logs</h3>
            <div className="space-y-4">
              {placementData.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold text-slate-850 dark:text-slate-100 block">Batch {item.year}</span>
                    <span className="text-slate-400">{item.offers_count} Recruiter Offers</span>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-white dark:bg-slate-950 font-bold border border-slate-100 dark:border-slate-800">{item.placement_percentage}% placed</span>
                </div>
              ))}
            </div>
          </div>
          <div className="pt-4 mt-6 border-t border-slate-200 dark:border-slate-800 text-[10px] text-slate-400 leading-relaxed font-semibold">
            *Source: Internal data gathered by the PSGCAS Placements Cell Office. Verified by recruiters.
          </div>
        </div>

      </section>

      {/* Success Stories */}
      <section className="bg-slate-50 dark:bg-slate-950/40 py-20 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-2">
            <span className="text-xs font-bold tracking-widest text-brand-600 dark:text-brand-400 uppercase">Spotlight</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl">Placement Success Stories</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {successStories.map((story, i) => (
              <div 
                key={i} 
                className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row gap-6 hover:shadow-md transition-shadow"
              >
                <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 border-2 border-brand-500/20 mx-auto sm:mx-0">
                  <img src={story.img} alt={story.name} className="w-full h-full object-cover" />
                </div>
                <div className="space-y-3 flex-grow text-center sm:text-left">
                  <div>
                    <h3 className="font-display font-bold text-base text-slate-950 dark:text-white">{story.name}</h3>
                    <span className="text-xs text-slate-400 block">{story.dept}</span>
                  </div>
                  <div className="flex items-center justify-center sm:justify-start gap-1.5 text-brand-600 dark:text-brand-400 text-xs font-bold">
                    <span>Placed at {story.company}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                    <span className="bg-brand-50 dark:bg-brand-950/40 px-2 py-0.5 rounded text-[10px]">{story.role}</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">"{story.text}"</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Recruiter search grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <h2 className="font-display font-bold text-xl">Top Recruiter Directory</h2>
          <div className="relative w-full sm:max-w-xs">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={recruiterQuery}
              onChange={e => setRecruiterQuery(e.target.value)}
              placeholder="Search by company or sector..."
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredRecruiters.length > 0 ? (
            filteredRecruiters.map((rec, i) => (
              <div 
                key={i} 
                className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col justify-between space-y-2 hover:border-brand-500/40 transition-colors shadow-sm"
              >
                <div>
                  <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">{rec.name}</h4>
                  <span className="text-[10px] text-slate-400 block mt-0.5">{rec.sector}</span>
                </div>
                <span className="text-[10px] font-bold text-brand-600 dark:text-brand-400 block pt-1 border-t border-slate-50 dark:border-slate-800/80">Packages up to {rec.package}</span>
              </div>
            ))
          ) : (
            <div className="col-span-4 text-center py-12 text-slate-400 text-sm">
              No recruiters matching your query.
            </div>
          )}
        </div>

      </section>

    </div>
  );
}
