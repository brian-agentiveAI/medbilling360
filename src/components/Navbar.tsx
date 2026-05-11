import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Specialties', path: '/specialties' },
    { name: 'Why Us', path: '/#why-us' },
    { name: 'Resources', path: '/#resources' },
    { name: 'Contact', path: '/#contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center group">
              <div className="relative h-14 w-auto flex items-center">
                 <img 
                  src="/logo.png" 
                  alt="Med Billing 360 Logo" 
                  className="h-full w-auto object-contain"
                  onError={(e) => {
                    // Fallback to a professional medical icon if the file isn't uploaded yet
                    e.currentTarget.style.display = 'none';
                    const parent = e.currentTarget.parentElement;
                    if (parent) {
                      const fallback = document.createElement('div');
                      fallback.className = 'flex items-center gap-2';
                      fallback.innerHTML = `
                        <div class="w-10 h-10 bg-[#004a99] rounded-lg flex items-center justify-center text-white font-bold text-xl">M</div>
                        <span class="text-2xl font-bold tracking-tight text-[#004a99]">Med Billing <span class="text-[#2e8b57]">360</span></span>
                      `;
                      parent.appendChild(fallback);
                    }
                  }}
                  referrerPolicy="no-referrer"
                />
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-[#004a99]",
                  location.pathname === link.path ? "text-[#004a99]" : "text-gray-600"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/audit"
              className="bg-[#0066cc] text-white px-6 py-2.5 rounded-md text-sm font-semibold hover:bg-[#0052a3] transition-all shadow-md hover:shadow-lg active:scale-95"
            >
              Request a Quote
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-[#004a99] p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-gray-700 hover:text-[#004a99] hover:bg-gray-50 rounded-md transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 px-3">
                <Link
                  to="/audit"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-[#0066cc] text-white px-6 py-3 rounded-md text-base font-semibold hover:bg-[#0052a3] shadow-md"
                >
                  Request a Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
