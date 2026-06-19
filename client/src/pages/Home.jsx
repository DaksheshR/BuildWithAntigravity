import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Award, Award as Ribbon, Briefcase, GraduationCap, 
  MapPin, Users, Calendar, BarChart3, ShieldCheck, Flame, Star
} from 'lucide-react';
import { motion } from 'framer-motion';

// Simple CountUp helper component
function CountUp({ end, duration = 2 }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const increment = end / (duration * 60);
    const handle = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(handle);
        setCount(end);
      } else {
        setCount(Math.ceil(start));
      }
    }, 1000 / 60);
    return () => clearInterval(handle);
  }, [end, duration]);
  return <span>{count.toLocaleString()}</span>;
}

export default function Home() {
  const canvasRef = useRef(null);

  // Animated particle background for the Hero section
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles = [];
    const particleCount = 60;

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.8;
        this.vy = (Math.random() - 0.5) * 0.8;
        this.radius = Math.random() * 2 + 1;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(14, 145, 230, 0.4)';
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      // Draw lines between close particles
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.08)';
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const stats = [
    { label: 'Students Enrolled', val: 12500, suffix: '+', icon: Users, color: 'from-blue-500 to-cyan-500' },
    { label: 'UG & PG Courses', val: 75, suffix: '+', icon: GraduationCap, color: 'from-indigo-500 to-purple-500' },
    { label: 'Distinguished Faculty', val: 380, suffix: '+', icon: Award, color: 'from-amber-500 to-orange-500' },
    { label: 'Annual Placements', val: 1800, suffix: '+', icon: Briefcase, color: 'from-emerald-500 to-teal-500' },
  ];

  const recruiters = [
    'Goldman Sachs', 'Deloitte', 'Cognizant', 'Wipro', 'TCS', 
    'Google', 'Infosys', 'McKinsey', 'Federal Bank', 'Accenture'
  ];

  const achievements = [
    { title: 'NIRF Ranking #24', desc: 'Consistently ranked among the top 25 colleges across India by Ministry of Education.', icon: Ribbon },
    { title: 'NAAC A++ Grade', desc: 'Highest possible accreditation rating score of 3.68/4.00 in the 4th cycle.', icon: ShieldCheck },
    { title: 'GRD Incubator Success', desc: 'PSG student startup "EcoPack" secured 15 Lakhs seed fund at National Innovate Hack.', icon: Flame }
  ];

  const featuredEvents = [
    { id: 1, title: 'PSG Cyber Fest 26', cat: 'Technical', date: 'Jul 22, 2026', desc: 'Flagship national level tech symposium hosting coding, hackathons, and design contests.' },
    { id: 2, title: 'CASCALL 2026', cat: 'Cultural', date: 'Aug 14, 2026', desc: 'Coimbatore\'s biggest cultural event showcasing music, dance choreography, and art.' }
  ];

  return (
    <div className="relative overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center bg-slate-900 text-white dark:bg-slate-950 pt-16 overflow-hidden">
        {/* Particle Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-10" />
        
        {/* Glow effects */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-brand-500/10 blur-3xl animate-pulse-slow pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl animate-pulse-slow pointer-events-none" style={{ animationDelay: '4s' }} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full py-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Hero text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-left"
          >
            <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-xs font-semibold text-brand-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Admissions Open for Academic Year 2026-27</span>
            </div>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-tight">
              Shaping Minds.<br />
              <span className="bg-gradient-to-r from-brand-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">Powering Futures.</span>
            </h1>
            <p className="text-slate-300 text-base sm:text-lg max-w-lg leading-relaxed">
              PSG College of Arts and Science offers a stellar, future-proof education in science, arts, humanities, and commerce, set on a premium campus in Coimbatore.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link 
                to="/admissions" 
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-brand-500/25 transition-all duration-300 flex items-center space-x-2 hover:scale-[1.02]"
              >
                <span>Apply Online Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link 
                to="/academics" 
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-white font-semibold text-sm backdrop-blur-md transition-all duration-300 flex items-center space-x-2 hover:scale-[1.02]"
              >
                <span>Explore Programs</span>
              </Link>
            </div>
          </motion.div>

          {/* Hero visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[450px] aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-slate-800/50 backdrop-blur-sm group">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent z-10" />
              
              {/* Futuristic interface overlay */}
              <div className="absolute inset-0 z-20 p-6 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className="px-3 py-1.5 rounded-xl bg-brand-500/20 backdrop-blur-md border border-brand-500/30 text-xs font-semibold text-brand-300 flex items-center space-x-1.5">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>Established 1947</span>
                  </div>
                  <span className="text-[10px] text-white/50 tracking-widest font-mono uppercase bg-slate-900/60 backdrop-blur-md px-2 py-1 rounded border border-white/5">SECURE PORTAL</span>
                </div>
                
                <div className="space-y-2">
                  <span className="text-[10px] font-bold tracking-widest text-brand-400 uppercase">Interactive Campus Gateway</span>
                  <h3 className="font-display font-bold text-lg text-white leading-tight">Coimbatore's Premier Arts & Science Institution</h3>
                  <div className="flex items-center space-x-2.5 pt-1 text-slate-300 text-xs">
                    <MapPin className="w-3.5 h-3.5 text-brand-500" />
                    <span>Civil Aerodrome Post, Coimbatore</span>
                  </div>
                </div>
              </div>

              {/* Simulated campus artwork */}
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-950/60 to-brand-950/60">
                <svg className="w-40 h-40 text-brand-400/20 animate-pulse-slow" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 5" />
                  <polygon points="50,15 80,75 20,75" stroke="currentColor" strokeWidth="2" />
                  <circle cx="50" cy="48" r="8" fill="currentColor" />
                </svg>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="py-16 bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="text-center p-4 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-950/30 transition-all duration-300 group">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4 text-slate-700 dark:text-slate-300 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-950 dark:text-white">
                    <CountUp end={stat.val} />{stat.suffix}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. ACHIEVEMENTS & NIRF */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950/40 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          <div className="space-y-3 max-w-xl mx-auto">
            <span className="text-xs font-bold tracking-widest text-brand-600 dark:text-brand-400 uppercase">Accreditations & Excellence</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl">National Rankings & Achievements</h2>
            <p className="text-slate-500 text-sm">PSG College of Arts and Science consistently achieves milestones that validate its status as a world-class academic center.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {achievements.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 text-left space-y-4 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="w-11 h-11 rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-950/40 dark:text-brand-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-lg">{item.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 4. PLACEMENT HIGHLIGHTS */}
      <section className="py-20 bg-white dark:bg-slate-900 transition-colors overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <span className="text-xs font-bold tracking-widest text-brand-600 dark:text-brand-400 uppercase">Placements Cell</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl">Gateway to Premium Careers</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
              Our placements record speaks for itself. We host continuous recruiter drives, mock interviews, and training cells supported by alumni at leading global firms.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-2">
              <div className="border-l-3 border-brand-500 pl-4">
                <span className="text-xs text-slate-400 block font-medium">Highest Package</span>
                <span className="font-display font-extrabold text-2xl">18.5 LPA</span>
              </div>
              <div className="border-l-3 border-indigo-500 pl-4">
                <span className="text-xs text-slate-400 block font-medium">Average Package</span>
                <span className="font-display font-extrabold text-2xl">6.2 LPA</span>
              </div>
            </div>
            <div className="pt-4">
              <Link 
                to="/placements" 
                className="inline-flex items-center space-x-2 text-sm font-semibold text-brand-600 hover:text-brand-500 dark:text-brand-400 dark:hover:text-brand-300"
              >
                <span>View Placements Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="bg-slate-50 dark:bg-slate-950 p-8 rounded-2xl border border-slate-100 dark:border-slate-800">
              <h4 className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-6 text-center">Industry Leaders Recruiting At PSGCAS</h4>
              
              {/* Recruiter marquee grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {recruiters.map((name, i) => (
                  <div 
                    key={i} 
                    className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex items-center justify-center text-center shadow-sm hover:scale-105 transition-transform"
                  >
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300 font-display">{name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 5. EVENTS & NEWS */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950/40 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-1">
              <span className="text-xs font-bold tracking-widest text-brand-600 dark:text-brand-400 uppercase font-mono">Stay Tuned</span>
              <h2 className="font-display font-bold text-3xl">Upcoming Campus Events</h2>
            </div>
            <Link 
              to="/events" 
              className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-900 text-xs font-semibold flex items-center space-x-2 transition-all"
            >
              <span>See All Events</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredEvents.map((ev) => (
              <div 
                key={ev.id} 
                className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-400 text-[10px] font-bold uppercase">{ev.cat}</span>
                    <span className="text-xs text-slate-400 flex items-center font-semibold">
                      <Calendar className="w-3.5 h-3.5 text-brand-500 mr-1.5" />
                      {ev.date}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">{ev.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{ev.desc}</p>
                </div>
                <div className="pt-6 border-t border-slate-100 dark:border-slate-800 mt-6 flex justify-end">
                  <Link 
                    to="/events" 
                    className="text-xs font-bold text-brand-600 hover:text-brand-500 dark:text-brand-400 flex items-center space-x-1"
                  >
                    <span>Register Seat</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. ADMISSIONS CTA */}
      <section className="py-20 bg-gradient-to-r from-brand-900 to-indigo-950 text-white relative overflow-hidden">
        {/* Glow */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-brand-500/20 blur-3xl pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight">
            Take Your Next Step Toward Academic Excellence
          </h2>
          <p className="text-brand-100 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Apply online for Undergraduate and Postgraduate programs. Explore dynamic scholarship schemes and plan your career with Coimbatore's leading institution.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link 
              to="/admissions" 
              className="px-7 py-4 rounded-xl bg-white hover:bg-slate-100 text-brand-950 font-bold text-sm shadow-xl transition-all duration-300 flex items-center space-x-2 hover:scale-105"
            >
              <span>Apply for Admissions 2026</span>
            </Link>
            <Link 
              to="/admissions#calculator" 
              className="px-7 py-4 rounded-xl bg-brand-700/50 hover:bg-brand-700/70 border border-white/20 text-white font-bold text-sm backdrop-blur-md transition-all duration-300 flex items-center space-x-2 hover:scale-105"
            >
              <span>Check Eligibility & Fees</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
