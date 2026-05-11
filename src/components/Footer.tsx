import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Facebook, Instagram, Linkedin, Youtube, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#003366] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center">
              <div className="bg-white p-1 rounded-md">
                <img 
                  src="/logo.png" 
                  alt="Med Billing 360 Logo" 
                  className="h-10 w-auto object-contain"
                  onError={(e) => {
                    // Fallback to text if the logo isn't uploaded yet
                    e.currentTarget.style.display = 'none';
                    const parent = e.currentTarget.parentElement;
                    if (parent) {
                      const fallback = document.createElement('span');
                      fallback.className = 'text-2xl font-bold tracking-tight text-white';
                      fallback.innerHTML = 'Med Billing <span class="text-[#4ade80]">360</span>';
                      parent.appendChild(fallback);
                    }
                  }}
                  referrerPolicy="no-referrer"
                />
              </div>
            </Link>
            <div className="space-y-4">
              <div className="flex items-start gap-3 text-gray-300">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0 text-[#4ade80]" />
                <p>Oklahoma</p>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Phone className="w-5 h-5 flex-shrink-0 text-[#4ade80]" />
                <p>214-919-8306</p>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Mail className="w-5 h-5 flex-shrink-0 text-[#4ade80]" />
                <p>info@medbilling360.com</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 border-b border-white/10 pb-2">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/specialties" className="text-gray-300 hover:text-white transition-colors">Specialties</Link></li>
              <li><Link to="/audit" className="text-gray-300 hover:text-white transition-colors">Free Audit</Link></li>
              <li><Link to="/#why-us" className="text-gray-300 hover:text-white transition-colors">Why Choose Us</Link></li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-lg font-semibold mb-6 border-b border-white/10 pb-2">Business Hours</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="flex justify-between"><span>Mon</span> <span>8:00 am - 5:00 pm</span></li>
              <li className="flex justify-between"><span>Tue</span> <span>8:00 am - 5:00 pm</span></li>
              <li className="flex justify-between"><span>Wed</span> <span>8:00 am - 5:00 pm</span></li>
              <li className="flex justify-between"><span>Thu</span> <span>8:00 am - 5:00 pm</span></li>
              <li className="flex justify-between"><span>Fri</span> <span>8:00 am - 5:00 pm</span></li>
              <li className="flex justify-between"><span>Sat</span> <span>Closed</span></li>
              <li className="flex justify-between"><span>Sun</span> <span>Closed</span></li>
            </ul>
          </div>

          {/* Connect */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold mb-6 border-b border-white/10 pb-2">Connect With Us</h3>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#4ade80] transition-all"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#4ade80] transition-all"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#4ade80] transition-all"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#4ade80] transition-all"><Youtube className="w-5 h-5" /></a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© {currentYear} Med Billing 360. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
