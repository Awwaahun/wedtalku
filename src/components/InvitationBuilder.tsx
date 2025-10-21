import { useState } from 'react';
import { supabase, Template } from '../lib/supabase';
import { Calendar, Clock, MapPin, Heart, Upload, Loader2 } from 'lucide-react';

interface BuilderProps {
  template: Template;
  onClose: () => void;
  onSuccess: (slug: string) => void;
}

export default function InvitationBuilder({ template, onClose, onSuccess }: BuilderProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    bride_name: '',
    groom_name: '',
    wedding_date: '',
    wedding_time: '',
    venue_name: '',
    venue_address: '',
    venue_maps_url: '',
    message: '',
    photo_url: ''
  });

  const generateSlug = () => {
    const bride = formData.bride_name.toLowerCase().replace(/\s+/g, '-');
    const groom = formData.groom_name.toLowerCase().replace(/\s+/g, '-');
    const random = Math.random().toString(36).substring(2, 6);
    return `${bride}-${groom}-${random}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const slug = generateSlug();

      const { data, error } = await supabase
        .from('invitations')
        .insert([{
          template_id: template.id,
          slug,
          ...formData,
          is_published: true
        }])
        .select()
        .single();

      if (error) throw error;

      onSuccess(slug);
    } catch (error) {
      console.error('Error creating invitation:', error);
      alert('Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full my-8">
        <div className="p-8 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Buat Undangan Anda</h2>
              <p className="text-gray-600 mt-1">Template: {template.name}</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-3xl leading-none"
            >
              &times;
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <Heart className="w-4 h-4 inline mr-2 text-rose-500" />
                Nama Mempelai Wanita
              </label>
              <input
                type="text"
                name="bride_name"
                value={formData.bride_name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-rose-400 focus:outline-none transition-colors"
                placeholder="Nama lengkap mempelai wanita"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <Heart className="w-4 h-4 inline mr-2 text-rose-500" />
                Nama Mempelai Pria
              </label>
              <input
                type="text"
                name="groom_name"
                value={formData.groom_name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-rose-400 focus:outline-none transition-colors"
                placeholder="Nama lengkap mempelai pria"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <Calendar className="w-4 h-4 inline mr-2 text-rose-500" />
                Tanggal Pernikahan
              </label>
              <input
                type="date"
                name="wedding_date"
                value={formData.wedding_date}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-rose-400 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <Clock className="w-4 h-4 inline mr-2 text-rose-500" />
                Waktu Acara
              </label>
              <input
                type="time"
                name="wedding_time"
                value={formData.wedding_time}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-rose-400 focus:outline-none transition-colors"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <MapPin className="w-4 h-4 inline mr-2 text-rose-500" />
                Nama Tempat Acara
              </label>
              <input
                type="text"
                name="venue_name"
                value={formData.venue_name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-rose-400 focus:outline-none transition-colors"
                placeholder="Contoh: Gedung Pernikahan XYZ"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Alamat Lengkap Tempat Acara
              </label>
              <input
                type="text"
                name="venue_address"
                value={formData.venue_address}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-rose-400 focus:outline-none transition-colors"
                placeholder="Jl. Contoh No. 123, Jakarta"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Google Maps URL (Opsional)
              </label>
              <input
                type="url"
                name="venue_maps_url"
                value={formData.venue_maps_url}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-rose-400 focus:outline-none transition-colors"
                placeholder="https://maps.google.com/..."
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <Upload className="w-4 h-4 inline mr-2 text-rose-500" />
                URL Foto Pasangan (Opsional)
              </label>
              <input
                type="url"
                name="photo_url"
                value={formData.photo_url}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-rose-400 focus:outline-none transition-colors"
                placeholder="https://example.com/photo.jpg"
              />
              <p className="text-sm text-gray-500 mt-1">Gunakan URL foto dari Pexels atau layanan lainnya</p>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Pesan untuk Tamu (Opsional)
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-rose-400 focus:outline-none transition-colors resize-none"
                placeholder="Tulis pesan khusus untuk tamu undangan Anda..."
              />
            </div>
          </div>

          <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 flex items-center space-x-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Membuat...</span>
                </>
              ) : (
                <span>Buat Undangan</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
