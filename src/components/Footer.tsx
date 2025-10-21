import { Heart, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
              <span className="text-2xl font-bold text-white">WeddingInvite</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Platform undangan pernikahan digital terpercaya untuk membuat momen spesial Anda lebih berkesan.
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Produk</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#templates" className="hover:text-rose-400 transition-colors">Template</a></li>
              <li><a href="#features" className="hover:text-rose-400 transition-colors">Fitur</a></li>
              <li><a href="#pricing" className="hover:text-rose-400 transition-colors">Harga</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">Tutorial</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Perusahaan</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-rose-400 transition-colors">Tentang Kami</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">Karir</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">Partner</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Kontak</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-rose-400" />
                <span>hello@weddinginvite.id</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-rose-400" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-rose-400 mt-0.5 flex-shrink-0" />
                <span>Jakarta, Indonesia</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm text-gray-400">
            &copy; 2025 WeddingInvite. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-sm hover:text-rose-400 transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm hover:text-rose-400 transition-colors">Terms of Service</a>
            <a href="#" className="text-sm hover:text-rose-400 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
