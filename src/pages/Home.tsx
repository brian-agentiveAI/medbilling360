import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  ArrowRight, 
  FileText, 
  CreditCard, 
  ShieldX, 
  Code, 
  Users, 
  Cpu, 
  Headphones 
} from 'lucide-react';
import { SERVICES, CLINICAL_FOCUS_AREAS } from '../constants';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2053" 
            alt="Medical Facility" 
            className="w-full h-full object-cover brightness-[0.4]"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
          >
            Maximize Your Revenue with Med Billing 360 Medical Billing Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl mb-10 text-gray-200 max-w-3xl mx-auto"
          >
            Trusted medical billing solutions that optimize your financial performance at a significantly reduced fee. Call us at 214-919-8306
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Link 
              to="/audit" 
              className="bg-[#0066cc] text-white px-10 py-4 rounded-md text-lg font-bold hover:bg-[#0052a3] transition-all shadow-xl hover:shadow-2xl inline-flex items-center gap-2 group"
            >
              REQUEST A QUOTE
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Core Services Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Services</h2>
            <div className="w-20 h-1 bg-[#0066cc] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.slice(0, 4).map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group text-center"
              >
                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[#0066cc] transition-colors">
                  {service.id === 'charge-entry' && <FileText className="w-8 h-8 text-[#0066cc] group-hover:text-white" />}
                  {service.id === 'payment-posting' && <CreditCard className="w-8 h-8 text-[#0066cc] group-hover:text-white" />}
                  {service.id === 'denial-management' && <ShieldX className="w-8 h-8 text-[#0066cc] group-hover:text-white" />}
                  {service.id === 'medical-coding' && <Code className="w-8 h-8 text-[#0066cc] group-hover:text-white" />}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <Link to="/services" className="text-[#0066cc] font-semibold flex items-center justify-center gap-1 hover:gap-2 transition-all">
                  Learn More <ChevronRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinical Focus Areas Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Clinical Focus Areas</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide specialized billing solutions across dozens of medical specialties, ensuring compliance and maximizing revenue for your specific practice needs.
            </p>
            <div className="w-20 h-1 bg-[#2e8b57] mx-auto mt-6"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {CLINICAL_FOCUS_AREAS.slice(0, 12).map((area, index) => (
              <motion.div
                key={area.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Link 
                  to={`/specialties/${area.id}`}
                  className="block p-4 bg-white rounded-lg border border-gray-100 shadow-sm hover:shadow-md hover:border-[#2e8b57] transition-all text-center group"
                >
                  <span className="text-sm font-bold text-gray-700 group-hover:text-[#2e8b57] transition-colors">{area.name}</span>
                </Link>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link 
              to="/specialties" 
              className="text-[#2e8b57] font-bold text-lg flex items-center justify-center gap-2 hover:gap-3 transition-all"
            >
              View All 40+ Specialties <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-us" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Med Billing 360</h2>
            <div className="w-20 h-1 bg-[#0066cc] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 bg-white rounded-full shadow-md flex items-center justify-center">
                <Users className="w-8 h-8 text-[#0066cc]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Experienced Team</h3>
              <p className="text-gray-600">Over 15 years of experience in medical billing and coding.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 bg-white rounded-full shadow-md flex items-center justify-center">
                <Cpu className="w-8 h-8 text-[#0066cc]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Advanced Technology</h3>
              <p className="text-gray-600">State-of-the-art software for efficient claims processing.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 bg-white rounded-full shadow-md flex items-center justify-center">
                <Headphones className="w-8 h-8 text-[#0066cc]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Dedicated Support</h3>
              <p className="text-gray-600">Exceptional customer service and personalized account management.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section (Footer Form) */}
      <section id="contact" className="py-20 bg-[#003366] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Ready to Optimize Your Revenue Cycle?</h2>
              <p className="text-xl text-gray-300 mb-8">
                Join hundreds of healthcare providers who have increased their collections by up to 20% with our specialized billing services.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#4ade80]" />
                  <span>Free initial audit of your current billing</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#4ade80]" />
                  <span>No long-term contracts required</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#4ade80]" />
                  <span>Transparent pricing based on collections</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Quick Inquiry</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input 
                    type="text" 
                    placeholder="Your Medical Specialty" 
                    className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-200 text-gray-900 focus:ring-2 focus:ring-[#0066cc] outline-none"
                  />
                  <input 
                    type="tel" 
                    placeholder="Phone Number" 
                    className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-200 text-gray-900 focus:ring-2 focus:ring-[#0066cc] outline-none"
                  />
                </div>
                <input 
                  type="text" 
                  placeholder="Monthly Insurance Collection Amount" 
                  className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-200 text-gray-900 focus:ring-2 focus:ring-[#0066cc] outline-none"
                />
                <textarea 
                  placeholder="Best time to call? Please briefly describe your requirements..." 
                  rows={3}
                  className="w-full px-4 py-3 rounded-md bg-gray-50 border border-gray-200 text-gray-900 focus:ring-2 focus:ring-[#0066cc] outline-none resize-none"
                ></textarea>
                <button 
                  type="submit" 
                  className="w-full bg-[#0066cc] text-white font-bold py-4 rounded-md hover:bg-[#0052a3] transition-all shadow-lg"
                >
                  SUBMIT FORM
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ChevronRight(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}
