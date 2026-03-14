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
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
            Future-Proof Your Business with <br/><span className="text-blue-500">Intelligent IT Solutions</span>
          </h1>
          <p className="text-xl text-slate-300 mb-10 max-w-3xl mx-auto">
            Stratosys Technologies LLC specializes in Staffing, Custom App Development, and AI Modernization to drive digital transformation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/services/staffing" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center gap-2">
              Find Talent <ArrowRight size={20} />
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

      <Footer />
    </div>
  );
}