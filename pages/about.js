import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { CheckCircle } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="pt-32 pb-16 px-4 max-w-7xl mx-auto sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-blue-600 font-bold uppercase tracking-wide mb-2">Who We Are</h2>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
              Accelerating Innovation for a Digital World.
            </h1>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              At Stratosys Technologies LLC, we are more than just an IT consultancy. We are strategic partners dedicated to modernizing businesses through cutting-edge technology. 
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Founded with a vision to bridge the gap between complex business challenges and scalable technology solutions, we specialize in helping organizations leverage the power of Cloud, AI, and Top-Tier Talent.
            </p>
            <p className='text-lg text-slate-600 mb-8 leading-relaxed'>
              At Stratosys, we’re a passionate team of technologists, designers, and problem-solvers dedicated to building innovative software solutions that empower businesses and transform industries. Founded on the belief that technology should simplify, not complicate, we specialize in delivering agile, scalable, and user-focused products—from custom applications to intelligent automation tools.
            </p>
              <p className='text-lg text-slate-600 mb-8 leading-relaxed'>
              We pride ourselves on our agility, personalized service, and commitment to excellence. We work closely with our clients to understand their unique challenges and craft solutions that deliver measurable impact. Whether you're a startup looking to bring an idea to life or an enterprise seeking digital transformation, we’re here to help you move forward—faster and smarter.
            </p>
            <p className='text-lg text-slate-600 mb-8 leading-relaxed'>
              Let’s build the future, together.  
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {["Superior Quality", "Client-Centric Approach", "Innovation First", "Integrity & Transparency", "Agile Methodology", "Outcome-Oriented", "Scalable Solutions", "Secure & Compliant", "Human-Centered Design", "Collaborative Partnerships"].map((val, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle className="text-green-500" size={20} />
                  <span className="font-semibold text-slate-800">{val}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-96 bg-slate-900 rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center">
            <div className="text-center p-8">
              <h3 className="text-6xl font-bold text-white mb-2">10+</h3>
              <p className="text-blue-200 font-medium text-xl">Years of Excellence</p>
              <div className="mt-8 border-t border-blue-400 pt-8">
                <h3 className="text-6xl font-bold text-white mb-2">50+</h3>
                <p className="text-blue-200 font-medium text-xl">Enterprise Projects</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}