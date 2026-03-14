import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { Code, Smartphone, Database } from 'lucide-react';

export default function CustomDev() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      
      <section className="bg-slate-900 pt-32 pb-20 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Custom Application Development</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            From concept to code, we build scalable, secure, and high-performance software tailored to your business logic.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <h2 className="text-3xl font-bold text-slate-900">Our Development Capabilities</h2>
          <p className="text-slate-600">
            We don't believe in cookie-cutter solutions. We utilize the latest frameworks to deliver excellence.
          </p>
          
          <div className="grid grid-cols-1 gap-6">
            <div className="flex gap-4">
              <div className="bg-blue-100 p-3 rounded-lg h-fit"><Code className="text-blue-600" /></div>
              <div>
                <h3 className="font-bold text-lg">Web Applications</h3>
                <p className="text-slate-600 text-sm">React, Next.js, Node.js. SPAs and PWAs.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-blue-100 p-3 rounded-lg h-fit"><Smartphone className="text-blue-600" /></div>
              <div>
                <h3 className="font-bold text-lg">Mobile Solutions</h3>
                <p className="text-slate-600 text-sm">Native (iOS/Android) and React Native/Flutter.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-blue-100 p-3 rounded-lg h-fit"><Database className="text-blue-600" /></div>
              <div>
                <h3 className="font-bold text-lg">API & Microservices</h3>
                <p className="text-slate-600 text-sm">Restful APIs, GraphQL, and scalable microservices.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
          <h3 className="font-bold text-xl mb-6">Technology Stack</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            {['React', 'Angular', 'Node.js', 'Python', 'Java', '.NET', 'AWS', 'PostgreSQL', 'Docker'].map(tech => (
              <div key={tech} className="p-4 bg-slate-50 rounded border hover:border-blue-500 transition cursor-default font-medium text-slate-700">
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}