import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-primary-400 mb-4">KOPABE</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Vendor terpercaya untuk peralatan pastry dan bakery berkualitas tinggi. 
              Kami berkomitmen memberikan solusi terbaik untuk mengembangkan bisnis bakery Anda.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Produk</h4>
            <ul className="space-y-2">
              <li>
                <a href="#products" className="text-gray-300 hover:text-primary-400 transition-colors">
                  Oven Deck
                </a>
              </li>
              <li>
                <a href="#products" className="text-gray-300 hover:text-primary-400 transition-colors">
                  Mixer Roti
                </a>
              </li>
              <li>
                <a href="#products" className="text-gray-300 hover:text-primary-400 transition-colors">
                  Chiller & Freezer
                </a>
              </li>
              <li>
                <a href="#products" className="text-gray-300 hover:text-primary-400 transition-colors">
                  Gastronom Pan
                </a>
              </li>
              <li>
                <a href="#products" className="text-gray-300 hover:text-primary-400 transition-colors">
                  Proofer
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Kontak</h4>
                         <div className="space-y-3">
               <div className="flex items-center space-x-3">
                 <Phone className="w-4 h-4 text-primary-400" />
                 <span className="text-gray-300">+62 882-9308-5840</span>
               </div>
               <div className="flex items-center space-x-3">
                 <Mail className="w-4 h-4 text-primary-400" />
                 <span className="text-gray-300">wsono8920@gmail.com</span>
               </div>
               <div className="flex items-start space-x-3">
                 <MapPin className="w-4 h-4 text-primary-400 mt-1" />
                 <span className="text-gray-300">
                   Pluit<br />
                   Jakarta Utara, DKI Jakarta
                 </span>
               </div>
             </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Kopabe. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-primary-400 text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 text-sm transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 text-sm transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
