import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Download, Info, Mail, HelpCircle, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { path: '/', label: 'Home', icon: Download },
    { path: '/about', label: 'About', icon: Info },
    { path: '/contact', label: 'Contact', icon: Mail },
    { path: '/faq', label: 'FAQ', icon: HelpCircle },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="h-10 w-10 bg-rose-600 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform">
              <Download className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-zinc-900">TokSave</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-bold transition-colors ${
                  location.pathname === link.path ? 'text-rose-600' : 'text-zinc-500 hover:text-rose-600'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/"
              className="bg-zinc-900 text-white text-sm font-bold px-6 py-3 rounded-xl hover:bg-black transition-all shadow-lg shadow-zinc-200"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-zinc-600 hover:text-rose-600 transition-colors"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-zinc-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-3 px-4 py-4 rounded-2xl font-bold transition-colors ${
                    location.pathname === link.path ? 'bg-rose-50 text-rose-600' : 'text-zinc-600 hover:bg-zinc-50'
                  }`}
                >
                  <link.icon className="h-5 w-5" />
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="bg-zinc-50 border-t border-zinc-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="h-8 w-8 bg-rose-600 rounded-lg flex items-center justify-center">
                <Download className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-black tracking-tighter text-zinc-900">TokSave</span>
            </Link>
            <p className="text-zinc-500 max-w-sm leading-relaxed">
              TokSave is the fastest and easiest way to download TikTok videos without watermark. 
              Always free, always secure, and always high quality.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-zinc-900 mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-zinc-500 hover:text-rose-600 transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-zinc-500 hover:text-rose-600 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-zinc-500 hover:text-rose-600 transition-colors">Contact</Link></li>
              <li><Link to="/faq" className="text-zinc-500 hover:text-rose-600 transition-colors">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-zinc-900 mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-zinc-500 hover:text-rose-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-zinc-500 hover:text-rose-600 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-zinc-500 hover:text-rose-600 transition-colors">DMCA</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-zinc-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-zinc-400">© 2024 TokSave. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="text-xs text-zinc-400">Made with ❤️ for creators</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-white font-sans selection:bg-rose-100 selection:text-rose-900">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
