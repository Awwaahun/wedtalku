import { Check, Sparkles } from 'lucide-react';

const plans = [
  {
    name: 'Free',
    price: '0',
    description: 'Sempurna untuk mencoba platform kami',
    features: [
      'Akses 20+ template gratis',
      'Undangan digital unlimited',
      'RSVP management dasar',
      'Lokasi Google Maps',
      'Share via link',
      'Support email'
    ],
    cta: 'Mulai Gratis',
    popular: false
  },
  {
    name: 'Premium',
    price: '99.000',
    description: 'Untuk pasangan yang menginginkan lebih',
    features: [
      'Semua fitur Free',
      'Akses semua template premium',
      'Custom domain (namakami.com)',
      'Musik latar otomatis',
      'Galeri foto unlimited',
      'Analytics pengunjung',
      'Countdown timer',
      'Hapus watermark',
      'Priority support 24/7'
    ],
    cta: 'Upgrade Premium',
    popular: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Untuk wedding organizer & bisnis',
    features: [
      'Semua fitur Premium',
      'White label solution',
      'Multi-user management',
      'Custom branding',
      'API access',
      'Dedicated account manager',
      'Custom development',
      'SLA guarantee'
    ],
    cta: 'Hubungi Kami',
    popular: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Harga Transparan & Terjangkau
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Pilih paket yang sesuai dengan kebutuhan pernikahan Anda
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-3xl p-8 ${
                plan.popular
                  ? 'bg-gradient-to-br from-rose-500 to-pink-500 text-white shadow-2xl scale-105'
                  : 'bg-white border-2 border-gray-200'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-400 to-yellow-500 text-white px-4 py-1.5 rounded-full flex items-center space-x-1 text-sm font-semibold shadow-lg">
                  <Sparkles className="w-4 h-4" />
                  <span>Paling Populer</span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className={`text-2xl font-bold mb-2 ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                  {plan.name}
                </h3>
                <div className="mb-3">
                  {plan.price === 'Custom' ? (
                    <div className={`text-4xl font-bold ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                      Custom
                    </div>
                  ) : (
                    <>
                      <span className={`text-5xl font-bold ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                        Rp{plan.price}
                      </span>
                      {plan.price !== '0' && (
                        <span className={`text-lg ${plan.popular ? 'text-white/80' : 'text-gray-600'}`}>
                          /sekali bayar
                        </span>
                      )}
                    </>
                  )}
                </div>
                <p className={`text-sm ${plan.popular ? 'text-white/90' : 'text-gray-600'}`}>
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start space-x-3">
                    <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                      plan.popular ? 'text-white' : 'text-rose-500'
                    }`} />
                    <span className={`text-sm ${plan.popular ? 'text-white/90' : 'text-gray-600'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-4 rounded-xl font-semibold transition-all ${
                  plan.popular
                    ? 'bg-white text-rose-500 hover:shadow-xl'
                    : 'bg-gradient-to-r from-rose-500 to-pink-500 text-white hover:shadow-lg'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
