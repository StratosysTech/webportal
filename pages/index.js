import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Link from 'next/link';
import { ArrowRight, Cpu, Users, Cloud } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-slate-900 pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-2xl md:text-4xl font-extrabold text-white mb-6">
            Future‑Focused Technology. People‑Driven Staffing. <br/><span className="text-blue-500">One Unified Solution.</span>
          </h3>
          <p className="text-xl text-slate-300 mb-10 max-w-3xl mx-auto">
            At Stratosys Technologies, we combine top-tier Staffing solutions with Custom App Development and AI Modernization to help businesses innovate, optimize, and transform for the future.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/services/staffing" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center gap-2">
              Get Started Today<ArrowRight size={20} />
            </Link>
            <Link href="/about" className="border border-slate-500 text-slate-300 px-8 py-3 rounded-lg font-semibold hover:bg-slate-800 transition">
              About Us
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
          <div className="p-6 border rounded-xl hover:shadow-lg transition-shadow bg-slate-50">
            <Users size={40} className="text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-2 text-slate-900">Elite Staffing</h3>
            <p className="text-slate-600 mb-4">Connecting you with top-tier IT talent through rigorous vetting processes.</p>
            <Link href="/services/staffing" className="text-blue-600 font-medium hover:underline">Learn more &rarr;</Link>
          </div>

          <div className="p-6 border rounded-xl hover:shadow-lg transition-shadow bg-slate-50">
            <Cpu size={40} className="text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-2 text-slate-900">Custom Development</h3>
            <p className="text-slate-600 mb-4">Tailored software solutions built with React, Node.js, and modern architectures.</p>
            <Link href="/services/custom-development" className="text-blue-600 font-medium hover:underline">Learn more &rarr;</Link>
          </div>

          <div className="p-6 border rounded-xl hover:shadow-lg transition-shadow bg-slate-50">
            <Cloud size={40} className="text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-2 text-slate-900">Cloud & AI</h3>
            <p className="text-slate-600 mb-4">Modernize legacy systems with AI-driven cloud architectures and automation.</p>
            <Link href="/services/cloud-ai" className="text-blue-600 font-medium hover:underline">Learn more &rarr;</Link>
          </div>
        </div>
      </section>

      {/* Our Clients */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-extrabold text-slate-900 text-center mb-12">Our Clients</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-center justify-center min-h-32">
              <h3 className="text-2xl font-bold text-slate-700">Verizon</h3>
            </div>
            <div className="p-8 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-center justify-center min-h-32">
              <h3 className="text-2xl font-bold text-slate-700">Johnson & Johnson</h3>
            </div>
            <div className="p-8 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-center justify-center min-h-32">
              <h3 className="text-2xl font-bold text-slate-700">Grant Thornton</h3>
            </div>
            <div className="p-8 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-center justify-center min-h-32">
              <h3 className="text-2xl font-bold text-slate-700">Milliman</h3>
            </div>
            <div className="p-8 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-center justify-center min-h-32">
              <h3 className="text-2xl font-bold text-slate-700">Augusta Sports</h3>
            </div>
            <div className="p-8 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-center justify-center min-h-32">
              <h3 className="text-2xl font-bold text-slate-700">Tezo</h3>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}