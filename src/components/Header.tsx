import { Heart } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
          <span className="text-2xl font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
            WeddingInvite
          </span>
        </div>
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#templates" className="text-gray-700 hover:text-rose-500 transition-colors font-medium">
            Templates
          </a>
          <a href="#features" className="text-gray-700 hover:text-rose-500 transition-colors font-medium">
            Fitur
          </a>
          <a href="#pricing" className="text-gray-700 hover:text-rose-500 transition-colors font-medium">
            Harga
          </a>
          <button className="bg-gradient-to-r from-rose-500 to-pink-500 text-white px-6 py-2.5 rounded-full font-medium hover:shadow-lg transform hover:scale-105 transition-all">
            Buat Undangan
          </button>
        </nav>
      </div>
    </header>
  );
}
