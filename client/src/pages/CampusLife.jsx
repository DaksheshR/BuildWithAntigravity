import React, { useState } from 'react';
import { 
  Users, BookOpen, Search, Coffee, Trophy, Home as House, 
  CheckCircle, ArrowRight, MapPin, ShieldCheck, Library 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CampusLife() {
  const [activeCategory, setActiveCategory] = useState('CLUBS');
  const [libraryQuery, setLibraryQuery] = useState('');
  const [libraryResult, setLibraryResult] = useState(null);

  const categories = [
    { id: 'CLUBS', name: 'Clubs & Groups', icon: Users },
    { id: 'SPORTS', name: 'Sports & Fitness', icon: Trophy },
    { id: 'HOSTEL', name: 'Hostel Blocks', icon: House },
    { id: 'LIBRARY', name: 'Central Library', icon: Library },
    { id: 'FOOD', name: 'Food Courts', icon: Coffee }
  ];

  const clubs = [
    { name: 'Rotaract Club', desc: 'Focuses on community service, leadership training, and organizing blood donation camps across Coimbatore.', logo: '🤝' },
    { name: 'Fine Arts Club', desc: 'The creative core of PSGCAS. Hosts drama workshops, musical bands, and prepares teams for CASCALL cultural fest.', logo: '🎨' },
    { name: 'Eco Club', desc: 'Champions organic composting, plastic-free campaigns, and tree-planting drives on campus.', logo: '🌱' },
    { name: 'PSG coding Club', desc: 'Hosts weekly hackathons, UI workshops, and peer-to-peer coding bootcamps.', logo: '💻' }
  ];

  const sports = [
    { facility: 'Olympic Running Track', detail: '400m synthetic running track certified for state-level athletic meets.' },
    { facility: 'Indoor Basketball Arena', detail: 'Polished wooden flooring court with floodlight facilities and 500+ spectator seating.' },
    { facility: 'Synthetic Tennis Courts', detail: 'Three international standard synthetic floodlit tennis courts.' },
    { facility: 'High-Tech Gymnasium', detail: 'Fully air-conditioned fitness center equipped with modern strength and cardio gear.' }
  ];

  const hostels = [
    { type: 'Boys Hostel', blocks: '5 Blocks (A, B, C, D, E)', rooms: '4-sharing and 2-sharing rooms', fee: 'INR 65,000 - 85,000 per year', facilities: 'Solar water heaters, Wi-Fi zones, 24/7 security, Gym access.' },
    { type: 'Girls Hostel', blocks: '4 Blocks (G1, G2, G3, G4)', rooms: '4-sharing and 3-sharing rooms', fee: 'INR 60,000 - 80,000 per year', facilities: 'Wi-Fi, study halls, biometric security entry, indoor badminton courts.' }
  ];

  const foodCourts = [
    { stall: 'Organic Canteen', type: 'Healthy Meals & Salads', highlight: 'Fresh juices, organic millet breakfast' },
    { stall: 'Aroma Cafe', type: 'Snacks & Beverages', highlight: 'Coffee, mocktails, continental snacks' },
    { stall: 'South Feast Canteen', type: 'Traditional Meals', highlight: 'Pure vegetarian South Indian lunches' }
  ];

  const mockBooks = [
    { title: 'Introduction to Algorithms', author: 'Cormen, Leiserson, Rivest', status: 'Available', shelf: 'CS-04-A' },
    { title: 'Principles of Biochemistry', author: 'Lehninger', status: 'Issued (Due Jul 10)', shelf: 'BIO-12-C' },
    { title: 'Postcolonial Literature', author: 'Edward Said', status: 'Available', shelf: 'ENG-02-B' },
    { title: 'Corporate Accounting', author: 'Reddy & Murthy', status: 'Available', shelf: 'COM-08-F' }
  ];

  const handleLibrarySearch = (e) => {
    e.preventDefault();
    if (!libraryQuery.trim()) return;

    const result = mockBooks.filter(book => 
      book.title.toLowerCase().includes(libraryQuery.toLowerCase()) || 
      book.author.toLowerCase().includes(libraryQuery.toLowerCase())
    );

    setLibraryResult(result);
  };

  return (
    <div className="py-12 space-y-12">
      
      {/* Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-bold tracking-widest text-brand-600 dark:text-brand-400 uppercase">Campus Life</span>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl">Life At PSG College</h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-xs sm:text-sm leading-relaxed">
          A premium, green campus with world-class facilities. Explore clubs, sports, hostels, smart library, and dining options.
        </p>
      </section>

      {/* Categories Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex border-b border-slate-200 dark:border-slate-800 justify-center overflow-x-auto scrollbar-none pb-0.5">
          {categories.map(cat => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setLibraryQuery('');
                  setLibraryResult(null);
                }}
                className={`px-4 sm:px-6 py-3.5 border-b-2 font-display font-semibold text-xs sm:text-sm flex items-center space-x-2 shrink-0 transition-all ${
                  activeCategory === cat.id 
                    ? 'border-brand-600 text-brand-600 dark:border-brand-400 dark:text-brand-400' 
                    : 'border-transparent text-slate-500 hover:text-slate-850 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main categories wrapper */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            
            {/* CLUBS AND GROUPS */}
            {activeCategory === 'CLUBS' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {clubs.map((club, idx) => (
                  <div 
                    key={idx} 
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-6 rounded-2xl shadow-sm flex items-start space-x-4 hover:shadow-md transition-shadow group"
                  >
                    <div className="text-3xl bg-slate-50 dark:bg-slate-950 p-3 rounded-xl group-hover:scale-105 transition-transform">{club.logo}</div>
                    <div className="space-y-2">
                      <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">{club.name}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{club.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* SPORTS AND FITNESS */}
            {activeCategory === 'SPORTS' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {sports.map((item, idx) => (
                  <div 
                    key={idx} 
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-6 rounded-2xl shadow-sm flex justify-between items-center"
                  >
                    <div className="space-y-1">
                      <h3 className="font-display font-bold text-sm text-slate-950 dark:text-white">{item.facility}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{item.detail}</p>
                    </div>
                    <Trophy className="w-5 h-5 text-indigo-500 shrink-0 ml-4" />
                  </div>
                ))}
              </div>
            )}

            {/* HOSTELS */}
            {activeCategory === 'HOSTEL' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {hostels.map((hostel, idx) => (
                  <div 
                    key={idx} 
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-6 rounded-2xl shadow-sm flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">{hostel.type}</h3>
                        <span className="text-[10px] bg-brand-50 text-brand-600 dark:bg-brand-950/30 dark:text-brand-400 px-2 py-0.5 rounded font-bold">{hostel.blocks}</span>
                      </div>
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1.5">
                          <span className="text-slate-400">Accommodations</span>
                          <span className="font-semibold">{hostel.rooms}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1.5">
                          <span className="text-slate-400">Establishment Fees</span>
                          <span className="font-semibold text-emerald-600 dark:text-emerald-400">{hostel.fee}</span>
                        </div>
                        <div className="space-y-1">
                          <span className="text-slate-400 block">Dormitory Amenities</span>
                          <p className="text-slate-700 dark:text-slate-300 font-semibold leading-relaxed bg-slate-50 dark:bg-slate-950 p-2.5 rounded-lg border border-slate-100 dark:border-slate-800">{hostel.facilities}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* CENTRAL LIBRARY */}
            {activeCategory === 'LIBRARY' && (
              <div className="space-y-8 max-w-2xl mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
                
                <div className="space-y-1.5 text-center">
                  <h3 className="font-display font-bold text-base">E-Resource Catalog Checker</h3>
                  <p className="text-xs text-slate-400">Check availability of academic volumes across library shelves.</p>
                </div>

                <form onSubmit={handleLibrarySearch} className="flex gap-2">
                  <input
                    type="text"
                    value={libraryQuery}
                    onChange={e => setLibraryQuery(e.target.value)}
                    placeholder="Search by title (e.g. Algorithms) or author..."
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 rounded-xl text-xs focus:ring-1 focus:ring-brand-500 focus:outline-none"
                  />
                  <button 
                    type="submit" 
                    className="px-5 py-2.5 bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs rounded-xl shrink-0 transition-colors"
                  >
                    Catalog Search
                  </button>
                </form>

                <AnimatePresence mode="wait">
                  {libraryResult && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="space-y-3.5 pt-2"
                    >
                      {libraryResult.length > 0 ? (
                        libraryResult.map((book, idx) => (
                          <div 
                            key={idx} 
                            className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs"
                          >
                            <div>
                              <span className="font-bold text-slate-900 dark:text-white block">{book.title}</span>
                              <span className="text-[10px] text-slate-450 block mt-0.5">Author: {book.author}</span>
                            </div>
                            <div className="text-right">
                              <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                                book.status === 'Available' 
                                  ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400' 
                                  : 'bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400'
                              }`}>{book.status}</span>
                              <span className="block text-[9px] text-slate-400 mt-1 font-semibold">Shelf: {book.shelf}</span>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-4 text-slate-400 text-xs font-semibold">
                          No matching books found. For specialized journal volumes, please contact the Central Desk.
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* FOOD COURTS */}
            {activeCategory === 'FOOD' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {foodCourts.map((food, idx) => (
                  <div 
                    key={idx} 
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="space-y-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 flex items-center justify-center text-lg">🍔</div>
                      <div>
                        <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">{food.stall}</h3>
                        <span className="text-[10px] text-slate-400 font-semibold">{food.type}</span>
                      </div>
                      <p className="text-xs font-bold text-brand-600 dark:text-brand-400 border-t border-slate-100 dark:border-slate-800 pt-2">Highlight: {food.highlight}</p>
                    </div>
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
