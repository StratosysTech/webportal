import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-32 pb-20 max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12">Contact Us</h1>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-slate-50 p-8 rounded-xl">
            <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input type="text" className="w-full p-2 border rounded" placeholder="Your Name" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input type="email" className="w-full p-2 border rounded" placeholder="Your Email" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Message</label>
                <textarea className="w-full p-2 border rounded h-32" placeholder="How can we help?"></textarea>
              </div>
              <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 w-full">Send Message</button>
            </form>
          </div>

          <div className="space-y-8">
            <div className="flex items-start">
              <Mail className="text-blue-600 mr-4" size={24} />
              <div>
                <h3 className="font-bold">Email</h3>
                <p className="text-slate-600">contact@stratosystech.com</p>
              </div>
            </div>
            <div className="flex items-start">
              <Phone className="text-blue-600 mr-4" size={24} />
              <div>
                <h3 className="font-bold">Phone</h3>
                <p className="text-slate-600">+1 (571) 571-3656</p>
              </div>
            </div>
            <div className="flex items-start">
              <MapPin className="text-blue-600 mr-4" size={24} />
              <div>
                <h3 className="font-bold">Headquarters</h3>
                <p className="text-slate-600">
                  Brambleton, <br/>
                  VA - 20148, USA.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}