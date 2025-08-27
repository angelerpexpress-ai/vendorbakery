import { Award, Users, Truck, Shield } from 'lucide-react';

export default function AboutSection() {
  const features = [
    {
      icon: Award,
      title: 'Kualitas Terjamin',
      description: 'Semua produk kami memiliki kualitas terbaik dengan standar internasional.'
    },
    {
      icon: Users,
      title: 'Layanan Pelanggan',
      description: 'Tim support kami siap membantu Anda 24/7 untuk semua kebutuhan.'
    },
    {
      icon: Truck,
      title: 'Pengiriman Cepat',
      description: 'Layanan pengiriman cepat ke seluruh Indonesia dengan tracking real-time.'
    },
    {
      icon: Shield,
      title: 'Garansi Resmi',
      description: 'Semua produk dilengkapi dengan garansi resmi dan layanan purna jual.'
    }
  ];

  return (
    <section id="about" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Mengapa Memilih{' '}
                <span className="text-primary-600">Kopabe?</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Kopabe adalah vendor terpercaya yang mengkhususkan diri dalam menyediakan 
                peralatan pastry dan bakery berkualitas tinggi. Dengan pengalaman bertahun-tahun 
                di industri ini, kami memahami kebutuhan bisnis bakery yang berkembang.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Kami berkomitmen untuk memberikan produk terbaik dengan layanan purna jual 
                yang memuaskan, membantu Anda mengembangkan bisnis bakery yang sukses.
              </p>
            </div>

            {/* Features */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                      <feature.icon className="w-6 h-6 text-primary-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">5+</div>
                <div className="text-sm text-gray-600">Tahun Pengalaman</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">100+</div>
                <div className="text-sm text-gray-600">Klien Puas</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">50+</div>
                <div className="text-sm text-gray-600">Produk Tersedia</div>
              </div>
            </div>
          </div>

          {/* Image/Visual */}
          <div className="relative">
            <div className="bg-gradient-to-br from-primary-100 to-orange-100 rounded-2xl p-8">
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Visi Kami
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Menjadi partner terpercaya dalam pengembangan bisnis pastry dan bakery 
                    di Indonesia dengan menyediakan peralatan berkualitas tinggi dan 
                    layanan yang memuaskan.
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg p-4 text-center">
                    <div className="text-2xl mb-2">🎯</div>
                    <h4 className="font-semibold text-gray-900">Kualitas</h4>
                    <p className="text-xs text-gray-600">Produk terbaik</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 text-center">
                    <div className="text-2xl mb-2">🤝</div>
                    <h4 className="font-semibold text-gray-900">Kepercayaan</h4>
                    <p className="text-xs text-gray-600">Partner terpercaya</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 text-center">
                    <div className="text-2xl mb-2">💡</div>
                    <h4 className="font-semibold text-gray-900">Inovasi</h4>
                    <p className="text-xs text-gray-600">Teknologi terkini</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 text-center">
                    <div className="text-2xl mb-2">❤️</div>
                    <h4 className="font-semibold text-gray-900">Pelayanan</h4>
                    <p className="text-xs text-gray-600">Layanan terbaik</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
