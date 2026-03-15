import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-2xl font-bold tracking-tighter text-blue-400 mb-4">
            Stratosys<span className="text-white"> Technologies</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-sm">
            Empowering businesses through Staffing, Custom Software, and AI Innovation. 
            We build the future of IT.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-4">Services</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><Link href="/services/staffing" className="hover:text-white">IT Staffing</Link></li>
            <li><Link href="/services/custom-development" className="hover:text-white">App Development</Link></li>
            <li><Link href="/services/cloud-ai" className="hover:text-white">Cloud & AI</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-4">Company</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><Link href="/about" className="hover:text-white">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
        © {new Date().getFullYear()} Stratosys Technologies LLC. All rights reserved.
      </div>
    </footer>
  );
}