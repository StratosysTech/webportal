import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { Cloud, Cpu } from 'lucide-react';

export default function CloudAI() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      
      <section className="bg-slate-900 pt-32 pb-20 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Cloud & AI Modernization</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Transform legacy infrastructure into intelligent, future-ready ecosystems.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 hover:border-blue-500 transition">
            <Cloud className="w-10 h-10 text-blue-600 mb-4" />
            <h2 className="text-2xl font-bold mb-4">Cloud Migration</h2>
            <p className="text-slate-600 mb-4">
              Move beyond simple "lift and shift". We refactor your applications to be truly cloud-native, ensuring cost-efficiency and scalability on AWS, Azure, or Google Cloud.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 hover:border-blue-500 transition">
            <Cpu className="w-10 h-10 text-purple-600 mb-4" />
            <h2 className="text-2xl font-bold mb-4">Artificial Intelligence</h2>
            <p className="text-slate-600 mb-4">
              Integrate Generative AI and Machine Learning into your workflows to automate decision-making, optimize costs, and enhance customer experiences.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}