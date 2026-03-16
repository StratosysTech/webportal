import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [serviceMenuOpen, setServiceMenuOpen] = useState(false);

  return (
    <nav className="bg-gray-600 text-white shadow-lg fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            {/* <Link href="/" className="text-2xl font-bold tracking-tighter text-blue-400">
              Stratosys <span className="text-white">Technologies</span>
            </Link> */}
            <Link href="/">
              <img 
                src="/Stratosys Technologi_wesite_.png" 
                alt="Stratosys Technologies Logo" 
                className="h-24 w-auto"
              />
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link href="/" className="hover:text-blue-400 transition-colors">Home</Link>
            
            {/* Services Dropdown */}
            <div className="relative group">
              <button 
                className="flex items-center hover:text-blue-400 transition-colors focus:outline-none h-16"
                onMouseEnter={() => setServiceMenuOpen(true)}
              >
                Services <ChevronDown size={16} className="ml-1" />
              </button>
              
              {/* Dropdown Menu */}
              <div className="absolute left-0 mt-0 w-56 bg-white rounded-md shadow-lg py-2 hidden group-hover:block hover:block text-left">
                <Link href="/services/staffing" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 hover:text-blue-600">
                  IT Staffing
                </Link>
                <Link href="/services/custom-development" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 hover:text-blue-600">
                  Custom Development
                </Link>
                <Link href="/services/cloud-ai" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 hover:text-blue-600">
                  Cloud & AI
                </Link>
              </div>
            </div>

            <Link href="/about" className="hover:text-blue-400 transition-colors">About Us</Link>
            <Link href="/contact" className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md font-medium transition-all">
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-800 pb-4 text-left">
          <div className="px-2 pt-2 space-y-1">
            <Link href="/" className="block px-3 py-2 rounded-md hover:bg-slate-700">Home</Link>
            <div className="px-3 py-2 text-slate-400 text-sm font-bold uppercase">Services</div>
            <Link href="/services/staffing" className="block pl-6 pr-3 py-2 rounded-md hover:bg-slate-700 text-sm">IT Staffing</Link>
            <Link href="/services/custom-development" className="block pl-6 pr-3 py-2 rounded-md hover:bg-slate-700 text-sm">App Development</Link>
            <Link href="/services/cloud-ai" className="block pl-6 pr-3 py-2 rounded-md hover:bg-slate-700 text-sm">Cloud & AI</Link>
            <Link href="/about" className="block px-3 py-2 rounded-md hover:bg-slate-700 mt-2">About Us</Link>
            <Link href="/contact" className="block px-3 py-2 rounded-md hover:bg-slate-700">Contact Us</Link>
          </div>
        </div>
      )}
    </nav>
  );
}