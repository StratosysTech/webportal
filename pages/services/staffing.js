import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Link from 'next/link';
import { Check, Users, Clock, Briefcase, UserCheck } from 'lucide-react';

export default function Staffing() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <section className="bg-slate-900 pt-32 pb-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
              Strategic IT Staffing & <br/> <span className="text-blue-500">Talent Acquisition</span>
            </h1>
            <p className="text-xl text-slate-300 mb-8">
              We bridge the gap between demand and delivery. Stratosys Technologies provides 
              pre-vetted, high-caliber IT professionals to help you scale your teams 
              rapidly without compromising on quality.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition">
                Start Hiring
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">Flexible Engagement Models</h2>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            Every business has unique hiring cycles. We offer three distinct models to fit your operational needs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
            <Clock className="w-12 h-12 text-blue-600 mb-6" />
            <h3 className="text-xl font-bold mb-3">Staff Augmentation</h3>
            <p className="text-slate-600 mb-6 text-sm leading-relaxed">
              Ideal for short-term projects. We inject specialized talent into your existing 
              teams, managed by you, but on our payroll.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center text-sm text-slate-700"><Check size={16} className="mr-2 text-green-500"/> Instant Scalability</li>
              <li className="flex items-center text-sm text-slate-700"><Check size={16} className="mr-2 text-green-500"/> Reduced Overhead</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-blue-600 relative">
            <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs px-3 py-1 rounded-bl-lg font-bold">MOST POPULAR</div>
            <Briefcase className="w-12 h-12 text-blue-600 mb-6" />
            <h3 className="text-xl font-bold mb-3">Contract-to-Hire</h3>
            <p className="text-slate-600 mb-6 text-sm leading-relaxed">
              Reduce hiring risk by evaluating a candidate's technical skills and cultural fit 
              in a real-world environment before making a full-time commitment.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center text-sm text-slate-700"><Check size={16} className="mr-2 text-green-500"/> Risk Mitigation</li>
              <li className="flex items-center text-sm text-slate-700"><Check size={16} className="mr-2 text-green-500"/> Seamless Transition</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
            <Users className="w-12 h-12 text-blue-600 mb-6" />
            <h3 className="text-xl font-bold mb-3">Direct Hire</h3>
            <p className="text-slate-600 mb-6 text-sm leading-relaxed">
              For critical long-term roles. Our executive search team handles the entire recruitment 
              lifecycle, sourcing passive candidates.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center text-sm text-slate-700"><Check size={16} className="mr-2 text-green-500"/> Executive Search</li>
              <li className="flex items-center text-sm text-slate-700"><Check size={16} className="mr-2 text-green-500"/> Leadership Roles</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">The Stratosys Quality Promise</h2>
              <p className="text-lg text-slate-600 mb-6">
                We utilize a proprietary 4-step vetting methodology 
                that ensures only the top 3% of candidates make it to your desk.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: "1. AI-Driven Sourcing", desc: "Global talent pool scanning using predictive analytics." },
                  { title: "2. Technical Assessment", desc: "Rigorous coding challenges and architectural whiteboard sessions." },
                  { title: "3. Behavioral Interviewing", desc: "Evaluating soft skills and cultural alignment." },
                  { title: "4. Background Check", desc: "Comprehensive checks on work history and certifications." }
                ].map((step, i) => (
                  <div key={i} className="flex">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold mr-4">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-900">{step.title}</h4>
                      <p className="text-slate-600 text-sm mt-1">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
              <h3 className="text-xl font-bold mb-6 text-slate-900">Roles We Fill</h3>
              <div className="grid grid-cols-2 gap-4">
                {["Full Stack Developers", "DevOps Engineers", "Data Scientists", "Cloud Architects", "QA Automation", "Project Managers", "UI/UX Designers", "Security Analysts"].map((role, idx) => (
                  <div key={idx} className="flex items-center p-3 bg-white rounded shadow-sm border border-slate-100 text-sm font-medium text-slate-700">
                    <UserCheck size={16} className="text-blue-500 mr-2" />
                    {role}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}