import React, { Component } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, CheckCircle2, Award, ArrowRight } from 'lucide-react';
import { CLINICAL_FOCUS_AREAS } from '../constants';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState;
  public props: ErrorBoundaryProps;

  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: any, errorInfo: any) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 text-center bg-red-50 rounded-xl border border-red-100">
          <h2 className="text-2xl font-bold text-red-900 mb-4">Something went wrong.</h2>
          <p className="text-red-700">Please refresh the page or try again later.</p>
        </div>
      );
    }

    return this.props.children;
  }
}

export default function AuditForm() {
  const [formData, setFormData] = React.useState({
    fullName: '',
    practiceName: '',
    specialty: '',
    email: '',
    phoneNumber: '',
  });
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const path = 'auditRequests';
      await addDoc(collection(db, path), {
        ...formData,
        timestamp: serverTimestamp(),
      });
      setIsSuccess(true);
      setFormData({
        fullName: '',
        practiceName: '',
        specialty: '',
        email: '',
        phoneNumber: '',
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'auditRequests');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <ErrorBoundary>
      <div className="bg-white min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-[#003366] mb-6">Get Your Free Revenue Cycle Audit</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            360-degree billing analysis to identify hidden revenue and optimize collections.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-8 md:p-12">
          {isSuccess ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12 space-y-6"
            >
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-12 h-12 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">Request Submitted!</h2>
              <p className="text-xl text-gray-600">
                Thank you for your interest. One of our RCM experts will contact you shortly to schedule your free audit.
              </p>
              <button 
                onClick={() => setIsSuccess(false)}
                className="bg-[#2e8b57] text-white px-8 py-3 rounded-lg font-bold hover:bg-[#256e45] transition-all"
              >
                Submit Another Request
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Full Name</label>
                  <input
                    required
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Dr. Sarah Collins"
                    className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 focus:ring-2 focus:ring-[#2e8b57] outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Practice Name</label>
                  <input
                    required
                    type="text"
                    name="practiceName"
                    value={formData.practiceName}
                    onChange={handleChange}
                    placeholder="Apex Medical Group"
                    className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 focus:ring-2 focus:ring-[#2e8b57] outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Specialty</label>
                <select
                  required
                  name="specialty"
                  value={formData.specialty}
                  onChange={handleChange}
                  className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 focus:ring-2 focus:ring-[#2e8b57] outline-none transition-all appearance-none"
                >
                  <option value="">Select your specialty</option>
                  {CLINICAL_FOCUS_AREAS.map(area => (
                    <option key={area.id} value={area.name}>{area.name}</option>
                  ))}
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Email Address</label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="sarah.collins@apexmedical.com"
                    className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 focus:ring-2 focus:ring-[#2e8b57] outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Phone Number</label>
                  <input
                    required
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder="(555) 123-4567"
                    className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 focus:ring-2 focus:ring-[#2e8b57] outline-none transition-all"
                  />
                </div>
              </div>

              <button
                disabled={isSubmitting}
                type="submit"
                className="w-full bg-[#2e8b57] text-white font-bold py-5 rounded-xl hover:bg-[#256e45] transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-3 group disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Submitting...' : 'Request My Free Audit'}
                {!isSubmitting && <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />}
              </button>
            </form>
          )}
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-center justify-center gap-3 text-gray-600 font-semibold">
            <ShieldCheck className="w-6 h-6 text-[#2e8b57]" />
            <span>Secure & Confidential</span>
          </div>
          <div className="flex items-center justify-center gap-3 text-gray-600 font-semibold">
            <CheckCircle2 className="w-6 h-6 text-[#2e8b57]" />
            <span>HIPAA Compliant</span>
          </div>
          <div className="flex items-center justify-center gap-3 text-gray-600 font-semibold">
            <Award className="w-6 h-6 text-[#2e8b57]" />
            <span>SOC 2 Certified</span>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-20 flex flex-col md:flex-row items-center gap-8 bg-gray-50 p-8 rounded-2xl border border-gray-100">
          <img 
            src="https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=200&h=200" 
            alt="Jane Doe" 
            className="w-24 h-24 rounded-full object-cover shadow-lg"
            referrerPolicy="no-referrer"
          />
          <blockquote className="text-lg text-gray-700 italic">
            "Med Billing 360's audit uncovered $50,000 in missed revenue within a month. Highly recommend!"
            <footer className="mt-2 text-sm font-bold text-gray-900 not-italic">
              — Jane Doe, Clinic Manager, Summit Health.
            </footer>
          </blockquote>
        </div>
      </div>
    </div>
  </ErrorBoundary>
  );
}
