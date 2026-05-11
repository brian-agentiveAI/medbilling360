import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  FileText, 
  CreditCard, 
  ShieldX, 
  Code, 
  Clock, 
  BarChart 
} from 'lucide-react';
import { SERVICES } from '../constants';

export default function Services() {
  const getIcon = (id: string) => {
    switch (id) {
      case 'charge-entry': return <FileText className="w-10 h-10 text-[#0066cc]" />;
      case 'payment-posting': return <CreditCard className="w-10 h-10 text-[#0066cc]" />;
      case 'denial-management': return <ShieldX className="w-10 h-10 text-[#0066cc]" />;
      case 'medical-coding': return <Code className="w-10 h-10 text-[#0066cc]" />;
      case 'ar-follow-up': return <Clock className="w-10 h-10 text-[#0066cc]" />;
      case 'management-reporting': return <BarChart className="w-10 h-10 text-[#0066cc]" />;
      default: return <FileText className="w-10 h-10 text-[#0066cc]" />;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Med Billing 360 Services Details</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Med Billing 360 Services helps know your sten monis in the despondencies to mmtrust medical learders and functional mmuries.
          </p>
          <div className="w-24 h-1 bg-[#0066cc] mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all flex gap-8 group"
            >
              <div className="flex-shrink-0 w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center group-hover:bg-[#0066cc] transition-colors">
                <div className="group-hover:text-white transition-colors">
                  {getIcon(service.id)}
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
                <ul className="space-y-3">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3 text-gray-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0066cc] mt-2 flex-shrink-0" />
                      <span className="text-lg">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-24 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Clinical Focus Areas</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            Beyond our core services, we have deep expertise in over 40 medical specialties.
          </p>
          <Link 
            to="/specialties" 
            className="inline-flex items-center gap-2 bg-[#2e8b57] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#256e45] transition-all shadow-lg"
          >
            Explore All Specialties
          </Link>
        </div>
      </div>
    </div>
  );
}
