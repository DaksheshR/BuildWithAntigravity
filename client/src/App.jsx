import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Sun, Moon, Menu, X, Search, Bell, MessageSquare, ArrowUpRight, 
  MapPin, Phone, Mail, GraduationCap, ChevronRight, Send, HelpCircle,
  FileText, Calendar, Compass, Award, BookOpen, Users, Briefcase
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import API_BASE from './api';

// Import components (to be created)
import Home from './pages/Home';
import About from './pages/About';
import Academics from './pages/Academics';
import Admissions from './pages/Admissions';
import Placements from './pages/Placements';
import CampusLife from './pages/CampusLife';
import Research from './pages/Research';
import Alumni from './pages/Alumni';
import Events from './pages/Events';
import Contact from './pages/Contact';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [chatbotOpen, setChatbotOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: 'Welcome to PSGCAS AI Assistant! How can I help you today with admissions, courses, placement records, or campus events?' }
  ]);
  const [userMsg, setUserMsg] = useState('');
  const [chatLoading, setChatLoading] = useState(false);

  // Global Notifications State
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Admissions 2026 Open', text: 'Online application forms for UG & PG courses are now live.', time: '5 mins ago', read: false },
    { id: 2, title: 'Symposium Registration', text: 'Register for PSG Cyber Fest 26 before seats fill up.', time: '1 hr ago', read: false },
    { id: 3, title: 'Top Recruiter Visit', text: 'Goldman Sachs drive scheduled for next Monday.', time: '1 day ago', read: true }
  ]);

  // Apply dark mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Global search shortcut (Ctrl + K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Simple Notification triggers (simulate real-time update)
  useEffect(() => {
    const timer = setTimeout(() => {
      const newNotif = {
        id: Date.now(),
        title: 'New Event Scheduled',
        text: 'CASCALL 2026 registrations are now open on the Events page!',
        time: 'Just now',
        read: false
      };
      setNotifications(prev => [newNotif, ...prev]);
    }, 15000);
    return () => clearTimeout(timer);
  }, []);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!userMsg.trim()) return;

    const messageToSend = userMsg;
    setChatMessages(prev => [...prev, { sender: 'user', text: messageToSend }]);
    setUserMsg('');
    setChatLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/chatbot`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: messageToSend })
      });
      const data = await res.json();
      if (data.success) {
        setChatMessages(prev => [...prev, { sender: 'bot', text: data.reply }]);
      } else {
        setChatMessages(prev => [...prev, { sender: 'bot', text: 'Sorry, I am facing trouble connecting to the brain center right now.' }]);
      }
    } catch (err) {
      // Offline fallback
      setTimeout(() => {
        let reply = "I'm offline but I can still assist. For full details on admissions or courses, please browse our Academics and Admissions sections!";
        if (messageToSend.toLowerCase().includes('admissions') || messageToSend.toLowerCase().includes('apply')) {
          reply = 'Online Admissions for 2026-27 are open. Please head to our Admissions page to verify eligibility and submit your application!';
        } else if (messageToSend.toLowerCase().includes('placement')) {
          reply = 'PSGCAS has high placement statistics (97.4% placement rate, highest package 18.5 LPA). Explore the Placement dashboard for recruitment stats.';
        }
        setChatMessages(prev => [...prev, { sender: 'bot', text: reply }]);
      }, 500);
    } finally {
      setChatLoading(false);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Academics', path: '/academics' },
    { name: 'Admissions', path: '/admissions' },
    { name: 'Placements', path: '/placements' },
    { name: 'Campus Life', path: '/campus-life' },
    { name: 'Research', path: '/research' },
    { name: 'Alumni', path: '/alumni' },
    { name: 'Events', path: '/events' },
    { name: 'Contact', path: '/contact' },
  ];

  const searchData = [
    { name: 'B.Sc. Computer Science', type: 'Course', link: '/academics?type=UG' },
    { name: 'B.Com. Professional Accounting', type: 'Course', link: '/academics?type=UG' },
    { name: 'M.Sc. Biotechnology', type: 'Course', link: '/academics?type=PG' },
    { name: 'Online Application Portal', type: 'Admission', link: '/admissions' },
    { name: 'Fee Calculator Tool', type: 'Admission', link: '/admissions#calculator' },
    { name: 'CASCALL Cultural Fest 2026', type: 'Event', link: '/events' },
    { name: 'PSG Cyber Fest 2026', type: 'Event', link: '/events' },
    { name: 'Campus Hostel Facilities', type: 'Campus', link: '/campus-life#hostel' },
    { name: 'Recruiter Statistics', type: 'Placement', link: '/placements' },
    { name: 'GRD Startup Incubator Cell', type: 'Research', link: '/research#incubator' }
  ];

  const filteredSearch = searchQuery.trim() === '' ? [] :
    searchData.filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.type.toLowerCase().includes(searchQuery.toLowerCase()));

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col transition-colors duration-300">
        
        {/* GLOBAL HEADER */}
        <header className="sticky top-0 z-40 w-full glassmorphism border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
            
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <span className="font-display font-bold text-lg tracking-wide bg-gradient-to-r from-brand-700 to-indigo-700 dark:from-brand-300 dark:to-indigo-300 bg-clip-text text-transparent">PSGCAS</span>
                <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400">Coimbatore</span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="px-3.5 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100/50 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-900/50 transition-all duration-200"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Actions (Search, Notifications, Dark Mode, Menu) */}
            <div className="flex items-center space-x-2">
              
              {/* Search Trigger */}
              <button 
                onClick={() => setSearchOpen(true)}
                className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900 transition-colors relative"
                aria-label="Search site"
              >
                <Search className="w-5 h-5" />
                <span className="hidden md:inline-block ml-1.5 text-xs text-slate-400 font-normal border border-slate-300 dark:border-slate-700 px-1.5 py-0.5 rounded">Ctrl K</span>
              </button>

              {/* Notifications Toggle */}
              <div className="relative">
                <button 
                  onClick={() => setNotificationsOpen(!notificationsOpen)}
                  className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900 transition-colors relative"
                  aria-label="Toggle notifications"
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 animate-ping" />
                  )}
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
                  )}
                </button>

                {/* Notifications Dropdown Panel */}
                <AnimatePresence>
                  {notificationsOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setNotificationsOpen(false)} />
                      <motion.div 
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-2.5 w-80 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 py-2 z-50 overflow-hidden"
                      >
                        <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-950/20">
                          <span className="font-semibold text-sm">Notifications</span>
                          <button 
                            onClick={() => {
                              setNotifications(prev => prev.map(n => ({ ...n, read: true })));
                            }}
                            className="text-xs text-brand-600 hover:text-brand-700 dark:text-brand-400 font-medium"
                          >
                            Mark all read
                          </button>
                        </div>
                        <div className="max-h-64 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                          {notifications.map((item) => (
                            <div 
                              key={item.id} 
                              className={`p-3.5 hover:bg-slate-50 dark:hover:bg-slate-950/40 transition-colors ${!item.read ? 'bg-brand-50/20 dark:bg-brand-950/10' : ''}`}
                            >
                              <div className="flex justify-between items-start gap-1">
                                <span className={`text-xs font-semibold ${!item.read ? 'text-brand-600 dark:text-brand-400' : 'text-slate-700 dark:text-slate-300'}`}>{item.title}</span>
                                <span className="text-[10px] text-slate-400 whitespace-nowrap">{item.time}</span>
                              </div>
                              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{item.text}</p>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              {/* Theme Toggle */}
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900 transition-colors"
                aria-label="Toggle theme"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* Mobile Menu Toggle */}
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="xl:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900 transition-colors"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </header>

        {/* MOBILE NAVIGATION SIDEBAR */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              {/* Overlay */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileMenuOpen(false)}
                className="fixed inset-0 bg-black z-45"
              />
              {/* Drawer */}
              <motion.div 
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'tween', duration: 0.25 }}
                className="fixed right-0 top-0 bottom-0 w-80 bg-white dark:bg-slate-950 z-50 p-6 shadow-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center pb-6 border-b border-slate-100 dark:border-slate-800">
                    <span className="font-display font-bold text-lg text-brand-600 dark:text-brand-400">Navigation</span>
                    <button 
                      onClick={() => setMobileMenuOpen(false)}
                      className="p-1 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-950"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  <nav className="mt-8 flex flex-col space-y-4">
                    {navLinks.map((link) => (
                      <Link
                        key={link.name}
                        to={link.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-base font-semibold text-slate-700 hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-400 py-1 transition-colors"
                      >
                        {link.name}
                      </Link>
                    ))}
                  </nav>
                </div>
                <div className="pt-6 border-t border-slate-100 dark:border-slate-800 text-center">
                  <p className="text-xs text-slate-400">© 2026 PSG College of Arts & Science</p>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* PAGE CONTENT ROUTER */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/academics" element={<Academics />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/placements" element={<Placements />} />
            <Route path="/campus-life" element={<CampusLife />} />
            <Route path="/research" element={<Research />} />
            <Route path="/alumni" element={<Alumni />} />
            <Route path="/events" element={<Events />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* GLOBAL FOOTER */}
        <footer className="bg-slate-900 text-slate-400 dark:bg-slate-950 border-t border-slate-800 py-16 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            
            {/* Info and Address */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-white">
                <div className="w-9 h-9 rounded-lg bg-brand-600 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <span className="font-display font-bold text-lg tracking-wide">PSGCAS</span>
              </div>
              <p className="text-sm leading-relaxed text-slate-400">
                PSG College of Arts and Science, Coimbatore, Tamil Nadu, India. Accredited with A++ by NAAC (4th Cycle). An Institution of excellence with NIRF rank.
              </p>
              <div className="space-y-2.5 text-xs text-slate-400 mt-4">
                <div className="flex items-start space-x-2.5">
                  <MapPin className="w-4 h-4 text-brand-500 mt-0.5 shrink-0" />
                  <span>Avinashi Road, Civil Aerodrome Post, Coimbatore, TN - 641014</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <Phone className="w-4 h-4 text-brand-500 shrink-0" />
                  <span>+91-422-4303300</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <Mail className="w-4 h-4 text-brand-500 shrink-0" />
                  <span>principal@psgcas.ac.in</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-5">Academics & Admissions</h4>
              <ul className="space-y-3 text-sm">
                <li><Link to="/academics?type=UG" className="hover:text-white transition-colors">Undergraduate Programs</Link></li>
                <li><Link to="/academics?type=PG" className="hover:text-white transition-colors">Postgraduate Programs</Link></li>
                <li><Link to="/admissions" className="hover:text-white transition-colors">How to Apply Online</Link></li>
                <li><Link to="/admissions#fees" className="hover:text-white transition-colors">Tuition & Fee Structure</Link></li>
                <li><Link to="/admissions#scholarships" className="hover:text-white transition-colors">Scholarship Schemes</Link></li>
              </ul>
            </div>

            {/* Links 2 */}
            <div>
              <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-5">Research & Placements</h4>
              <ul className="space-y-3 text-sm">
                <li><Link to="/placements" className="hover:text-white transition-colors">Placement Records & statistics</Link></li>
                <li><Link to="/research" className="hover:text-white transition-colors">GRD Startup Incubator Cell</Link></li>
                <li><Link to="/research#publications" className="hover:text-white transition-colors">Faculty Research Papers</Link></li>
                <li><Link to="/campus-life#library" className="hover:text-white transition-colors">Futuristic Library</Link></li>
                <li><Link to="/alumni" className="hover:text-white transition-colors">Alumni Network & Registry</Link></li>
              </ul>
            </div>

            {/* Newsletter & Socials */}
            <div className="space-y-4">
              <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-5">Keep Updated</h4>
              <p className="text-xs leading-relaxed text-slate-400">Subscribe to our newsletter to receive deadlines, symposia, and placement notifications.</p>
              <form className="flex" onSubmit={e => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="w-full px-3.5 py-2.5 rounded-l-lg bg-slate-800 text-white placeholder-slate-500 border border-slate-700 focus:outline-none focus:border-brand-500 text-sm"
                />
                <button type="submit" className="px-4 rounded-r-lg bg-brand-600 hover:bg-brand-500 text-white flex items-center justify-center transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
              <div className="flex space-x-3.5 mt-6 pt-2">
                {['Twitter', 'LinkedIn', 'YouTube', 'Instagram'].map(social => (
                  <a key={social} href="#" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-brand-600 hover:text-white transition-all duration-300 flex items-center justify-center text-xs font-semibold text-slate-400">
                    {social[0]}
                  </a>
                ))}
              </div>
            </div>

          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-800 mt-12 pt-8 text-center text-xs text-slate-500 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© 2026 PSG College of Arts and Science. All Rights Reserved. Coimbatore, India.</p>
            <div className="flex space-x-6">
              <a href="#" className="hover:underline">Privacy Policy</a>
              <a href="#" className="hover:underline">Terms & Conditions</a>
              <a href="#" className="hover:underline">Sitemap</a>
            </div>
          </div>
        </footer>

        {/* SEARCH COMMAND PALETTE */}
        <AnimatePresence>
          {searchOpen && (
            <>
              {/* Overlay */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                exit={{ opacity: 0 }}
                onClick={() => setSearchOpen(false)}
                className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50"
              />
              {/* Search Container */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                transition={{ duration: 0.2 }}
                className="fixed top-[20%] left-1/2 -translate-x-1/2 w-full max-w-xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-4 z-55 overflow-hidden mx-4"
              >
                <div className="flex items-center space-x-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                  <Search className="w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search courses, admissions, placements, events..."
                    className="w-full bg-transparent border-0 focus:outline-none focus:ring-0 text-slate-800 dark:text-white text-base"
                    autoFocus
                  />
                  <button 
                    onClick={() => setSearchOpen(false)}
                    className="text-xs text-slate-400 hover:text-slate-600 bg-slate-100 dark:bg-slate-800 px-2.5 py-1.5 rounded-lg"
                  >
                    ESC
                  </button>
                </div>
                <div className="max-h-72 overflow-y-auto mt-4 space-y-1.5">
                  {filteredSearch.length > 0 ? (
                    filteredSearch.map((item, index) => (
                      <Link
                        key={index}
                        to={item.link}
                        onClick={() => {
                          setSearchOpen(false);
                          setSearchQuery('');
                        }}
                        className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-950/50 transition-colors group"
                      >
                        <span className="text-sm font-semibold group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">{item.name}</span>
                        <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded-full font-medium">{item.type}</span>
                      </Link>
                    ))
                  ) : searchQuery.trim() !== '' ? (
                    <div className="text-center py-6 text-slate-400 text-sm">
                      No results found for "{searchQuery}"
                    </div>
                  ) : (
                    <div className="py-2">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2 px-2">Popular Searches</span>
                      {searchData.slice(0, 4).map((item, index) => (
                        <Link
                          key={index}
                          to={item.link}
                          onClick={() => {
                            setSearchOpen(false);
                            setSearchQuery('');
                          }}
                          className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-950/50 text-sm font-medium text-slate-700 dark:text-slate-300"
                        >
                          <span>{item.name}</span>
                          <span className="text-xs text-slate-400">{item.type}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* FLOATING AI CHATBOT DRAWER */}
        <div className="fixed bottom-6 right-6 z-40">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setChatbotOpen(!chatbotOpen)}
            className="w-14 h-14 rounded-full bg-gradient-to-tr from-brand-600 to-indigo-600 flex items-center justify-center text-white shadow-xl shadow-brand-500/20 hover:shadow-brand-500/40 relative group"
            aria-label="Open AI Assistant"
          >
            <MessageSquare className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-white dark:border-slate-900 rounded-full" />
            
            {/* Hover tooltip */}
            <span className="absolute right-16 scale-0 group-hover:scale-100 origin-right transition-transform px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold whitespace-nowrap shadow-lg">
              Chat with AI Assistant
            </span>
          </motion.button>

          <AnimatePresence>
            {chatbotOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="absolute bottom-18 right-0 w-80 md:w-96 h-[500px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden"
              >
                {/* Chatbot Header */}
                <div className="p-4 bg-gradient-to-r from-brand-600 to-indigo-600 text-white flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center font-bold text-lg">🤖</div>
                    <div>
                      <h4 className="font-bold text-sm">PSGCAS Intellect-AI</h4>
                      <p className="text-[10px] text-brand-100 flex items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 mr-1.5 inline-block animate-pulse" />
                        Online & Ready to Help
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setChatbotOpen(false)}
                    className="p-1 rounded-lg hover:bg-white/10 text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Chat Messages */}
                <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-slate-50/50 dark:bg-slate-950/20">
                  {chatMessages.map((msg, index) => (
                    <div 
                      key={index} 
                      className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed shadow-sm ${
                        msg.sender === 'user' 
                          ? 'bg-brand-600 text-white rounded-br-none' 
                          : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200/50 dark:border-slate-800 rounded-bl-none'
                      }`}>
                        {/* Format Markdown bold tags in message */}
                        {msg.text.split('**').map((part, i) => i % 2 === 1 ? <strong key={i} className="font-bold">{part}</strong> : part)}
                      </div>
                    </div>
                  ))}
                  {chatLoading && (
                    <div className="flex justify-start">
                      <div className="bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-800 p-3 rounded-2xl rounded-bl-none flex items-center space-x-1.5">
                        <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  )}
                </div>

                {/* Input form */}
                <form 
                  onSubmit={handleSendMessage}
                  className="p-3 border-t border-slate-100 dark:border-slate-800 flex bg-white dark:bg-slate-900"
                >
                  <input
                    type="text"
                    value={userMsg}
                    onChange={(e) => setUserMsg(e.target.value)}
                    placeholder="Ask about admissions, placements, events..."
                    className="w-full px-3.5 py-2.5 rounded-l-xl bg-slate-100 dark:bg-slate-800 text-xs border-0 focus:outline-none focus:ring-1 focus:ring-brand-500"
                  />
                  <button 
                    type="submit" 
                    className="px-4 rounded-r-xl bg-brand-600 hover:bg-brand-500 text-white flex items-center justify-center transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </Router>
  );
}
