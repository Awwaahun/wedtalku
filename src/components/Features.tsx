import { Palette, Share2, Clock, CheckCircle, MapPin, Users } from 'lucide-react';

const features = [
  {
    icon: Clock,
    title: 'Instant & Cepat',
    description: 'Buat undangan dalam 5 menit. Pilih template, isi data, langsung jadi!',
    color: 'from-rose-500 to-pink-500'
  },
  {
    icon: Palette,
    title: 'Mudah Dikustomisasi',
    description: 'Sesuaikan warna, foto, dan teks sesuai keinginan Anda dengan mudah',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Share2,
    title: 'Bagikan Instant',
    description: 'Dapatkan link unik yang bisa langsung dibagikan via WhatsApp, Instagram, dll',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: MapPin,
    title: 'Lokasi Interaktif',
    description: 'Integrasi Google Maps memudahkan tamu menemukan lokasi acara',
    color: 'from-green-500 to-emerald-500'
  },
  {
    icon: Users,
    title: 'RSVP Management',
    description: 'Kelola konfirmasi kehadiran tamu dengan sistem RSVP terintegrasi',
    color: 'from-orange-500 to-red-500'
  },
  {
    icon: CheckCircle,
    title: 'Responsive Design',
    description: 'Tampil sempurna di semua perangkat, dari smartphone hingga desktop',
    color: 'from-indigo-500 to-purple-500'
  }
];

export default function Features() {
  return (
    <section id="features" className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Fitur Lengkap & Powerful
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Semua yang Anda butuhkan untuk membuat undangan pernikahan digital yang sempurna
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl border-2 border-gray-100 hover:border-rose-200 hover:shadow-xl transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
