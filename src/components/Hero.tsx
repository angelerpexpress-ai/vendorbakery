import { ArrowRight, CheckCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="bg-gradient-to-br from-primary-50 to-orange-50 section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Vendor Khusus{' '}
                <span className="text-primary-600">Alat Pastry & Bakery</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Temukan berbagai peralatan bakery berkualitas tinggi untuk mengembangkan bisnis pastry dan bakery Anda. 
                Dari oven deck hingga mixer roti, kami menyediakan solusi lengkap.
              </p>
            </div>

            {/* Features */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-primary-600 flex-shrink-0" />
                <span className="text-gray-700">Kualitas Terjamin</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-primary-600 flex-shrink-0" />
                <span className="text-gray-700">Garansi Resmi</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-primary-600 flex-shrink-0" />
                <span className="text-gray-700">Layanan Purna Jual</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-primary-600 flex-shrink-0" />
                <span className="text-gray-700">Pengiriman Cepat</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#products"
                className="btn-primary inline-flex items-center justify-center space-x-2"
              >
                <span>Lihat Produk</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="btn-secondary inline-flex items-center justify-center"
              >
                Hubungi Kami
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">50+</div>
                <div className="text-sm text-gray-600">Produk Tersedia</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">100+</div>
                <div className="text-sm text-gray-600">Klien Puas</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">5+</div>
                <div className="text-sm text-gray-600">Tahun Pengalaman</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-300">
              <div className="aspect-square bg-gradient-to-br from-primary-100 to-orange-100 rounded-xl flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-24 h-24 bg-primary-600 rounded-full mx-auto flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">K</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">KOPABE</h3>
                  <p className="text-gray-600">Solusi Lengkap Alat Bakery</p>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 bg-white rounded-lg shadow-lg p-4">
              <div className="text-center">
                <div className="text-lg font-bold text-primary-600">🔥</div>
                <div className="text-xs text-gray-600">Oven Deck</div>
              </div>
            </div>
            
            <div className="absolute -bottom-4 -left-4 bg-white rounded-lg shadow-lg p-4">
              <div className="text-center">
                <div className="text-lg font-bold text-primary-600">🥖</div>
                <div className="text-xs text-gray-600">Mixer Roti</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
