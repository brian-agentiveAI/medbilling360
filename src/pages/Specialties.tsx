import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronRight, Phone, CheckCircle2 } from 'lucide-react';
import { CLINICAL_FOCUS_AREAS } from '../constants';
import { cn } from '../lib/utils';

export default function Specialties() {
  const { specialtyId } = useParams();
  const navigate = useNavigate();
  
  const currentSpecialty = CLINICAL_FOCUS_AREAS.find(s => s.id === specialtyId) || CLINICAL_FOCUS_AREAS[5]; // Default to Cardiology

  React.useEffect(() => {
    if (!specialtyId) {
      navigate(`/specialties/${CLINICAL_FOCUS_AREAS[5].id}`, { replace: true });
    }
  }, [specialtyId, navigate]);

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar */}
          <aside className="lg:w-1/4">
            <div className="bg-[#003366] rounded-xl overflow-hidden shadow-xl sticky top-24">
              <div className="p-6 bg-[#004a99] border-b border-white/10">
                <h2 className="text-xl font-bold text-white">Clinical Focus Areas</h2>
              </div>
              <nav className="max-h-[600px] overflow-y-auto custom-scrollbar">
                {CLINICAL_FOCUS_AREAS.map((area) => (
                  <Link
                    key={area.id}
                    to={`/specialties/${area.id}`}
                    className={cn(
                      "block px-6 py-4 text-sm font-medium transition-all border-b border-white/5",
                      currentSpecialty.id === area.id 
                        ? "bg-[#2e8b57] text-white" 
                        : "text-gray-300 hover:bg-white/5 hover:text-white"
                    )}
                  >
                    {area.name}
                  </Link>
                ))}
              </nav>
            </div>
          </aside>

          {/* Content */}
          <main className="lg:w-3/4 bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">
            <motion.div
              key={currentSpecialty.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-12"
            >
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-4">{currentSpecialty.name}</h1>
                <div className="w-24 h-1 bg-[#0066cc] mb-8"></div>
                <p className="text-xl text-gray-700 leading-relaxed font-medium italic">
                  "{currentSpecialty.description}"
                </p>
              </div>

              <div className="space-y-8">
                <h2 className="text-2xl font-bold text-[#003366]">Why {currentSpecialty.name} Billing Is Different</h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {currentSpecialty.whyDifferent.map((point, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-600">
                      <CheckCircle2 className="w-6 h-6 text-[#2e8b57] mt-1 flex-shrink-0" />
                      <span className="text-lg leading-snug">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-red-50 border border-red-100 rounded-2xl p-8 md:p-10 space-y-6">
                <h2 className="text-2xl font-bold text-red-900">What Gets Denied (And Why)</h2>
                <ul className="space-y-4">
                  {currentSpecialty.whatGetsDenied.map((denial, index) => (
                    <li key={index} className="flex items-start gap-4 text-red-800">
                      <div className="w-2 h-2 rounded-full bg-red-400 mt-3 flex-shrink-0" />
                      <span className="text-lg font-medium">{denial}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-[#003366]">How We Solve It</h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  {currentSpecialty.howWeSolveIt}
                </p>
              </div>

              <div className="space-y-8">
                <h3 className="text-2xl font-bold text-gray-900">Comprehensive Revenue Cycle Management</h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  At Med Billing 360, we handle every aspect of your revenue cycle management (RCM) so you can focus on your patients, not paperwork.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {currentSpecialty.details.map((item, index) => (
                    <div key={index} className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                      <CheckCircle2 className="w-6 h-6 text-[#2e8b57]" />
                      <span className="font-medium text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Call to Action Box */}
              <div className="bg-[#003366] text-white rounded-2xl p-10 text-center space-y-8 shadow-xl">
                <div className="space-y-4">
                  <h3 className="text-3xl font-bold">Let's review your {currentSpecialty.ctaMetric} together</h3>
                  <p className="text-xl text-blue-100">Call <a href="tel:214-919-8306" className="text-white font-bold hover:underline">214-919-8306</a> or complete the form below.</p>
                </div>
                <Link 
                  to="/audit" 
                  className="inline-block bg-[#2e8b57] text-white px-12 py-5 rounded-xl text-xl font-bold hover:bg-[#256e45] transition-all shadow-lg hover:shadow-2xl"
                >
                  Get Your Free Audit
                </Link>
              </div>
            </motion.div>
          </main>
        </div>
      </div>
    </div>
  );
}
