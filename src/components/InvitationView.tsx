import { useState, useEffect } from 'react';
import { supabase, Invitation } from '../lib/supabase';
import { Calendar, Clock, MapPin, Share2, Copy, Check } from 'lucide-react';
import RSVPForm from './RSVPForm';

interface InvitationViewProps {
  slug: string;
}

export default function InvitationView({ slug }: InvitationViewProps) {
  const [invitation, setInvitation] = useState<Invitation | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [showRSVP, setShowRSVP] = useState(false);

  useEffect(() => {
    fetchInvitation();
  }, [slug]);

  const fetchInvitation = async () => {
    try {
      const { data, error } = await supabase
        .from('invitations')
        .select('*')
        .eq('slug', slug)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setInvitation(data);
        await incrementViewCount(data.id);
      }
    } catch (error) {
      console.error('Error fetching invitation:', error);
    } finally {
      setLoading(false);
    }
  };

  const incrementViewCount = async (id: string) => {
    try {
      await supabase.rpc('increment_view_count', { invitation_id: id }).catch(() => {
        supabase
          .from('invitations')
          .update({ view_count: invitation?.view_count ? invitation.view_count + 1 : 1 })
          .eq('id', id);
      });
    } catch (error) {
      console.error('Error incrementing view count:', error);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleShare = async () => {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `Undangan Pernikahan ${invitation?.bride_name} & ${invitation?.groom_name}`,
          text: `Kami mengundang Anda di pernikahan kami!`,
          url: url
        });
      } catch (error) {
        console.log('Share cancelled');
      }
    } else {
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-50 to-pink-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-rose-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat undangan...</p>
        </div>
      </div>
    );
  }

  if (!invitation) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-50 to-pink-50 p-4">
        <div className="text-center bg-white p-12 rounded-3xl shadow-xl max-w-md">
          <div className="text-6xl mb-4">😢</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Undangan Tidak Ditemukan</h2>
          <p className="text-gray-600">Maaf, undangan yang Anda cari tidak tersedia.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-white">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {invitation.photo_url && (
            <div className="relative h-96 overflow-hidden">
              <img
                src={invitation.photo_url}
                alt="Wedding couple"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>
          )}

          <div className="p-8 md:p-12 text-center">
            <div className="mb-8">
              <p className="text-rose-500 font-medium mb-4 text-lg">The Wedding of</p>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-2">
                {invitation.bride_name}
              </h1>
              <div className="text-3xl text-rose-400 my-4">&</div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900">
                {invitation.groom_name}
              </h1>
            </div>

            {invitation.message && (
              <div className="bg-rose-50 rounded-2xl p-6 mb-8">
                <p className="text-gray-700 italic leading-relaxed">
                  "{invitation.message}"
                </p>
              </div>
            )}

            <div className="space-y-6 mb-8">
              <div className="flex items-center justify-center space-x-3 text-gray-700">
                <Calendar className="w-6 h-6 text-rose-500" />
                <span className="text-lg font-medium">{formatDate(invitation.wedding_date)}</span>
              </div>

              <div className="flex items-center justify-center space-x-3 text-gray-700">
                <Clock className="w-6 h-6 text-rose-500" />
                <span className="text-lg font-medium">{invitation.wedding_time} WIB</span>
              </div>

              <div className="bg-gray-50 rounded-2xl p-6">
                <div className="flex items-start justify-center space-x-3 text-gray-700 mb-4">
                  <MapPin className="w-6 h-6 text-rose-500 flex-shrink-0 mt-1" />
                  <div className="text-left">
                    <p className="font-bold text-lg mb-1">{invitation.venue_name}</p>
                    <p className="text-gray-600">{invitation.venue_address}</p>
                  </div>
                </div>

                {invitation.venue_maps_url && (
                  <a
                    href={invitation.venue_maps_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
                  >
                    <MapPin className="w-5 h-5" />
                    <span>Lihat Lokasi</span>
                  </a>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <button
                onClick={() => setShowRSVP(true)}
                className="w-full sm:w-auto bg-gradient-to-r from-rose-500 to-pink-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-xl transition-all"
              >
                Konfirmasi Kehadiran
              </button>

              <button
                onClick={handleShare}
                className="w-full sm:w-auto bg-white text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg border-2 border-gray-200 hover:border-rose-300 hover:shadow-lg transition-all flex items-center justify-center space-x-2"
              >
                {copied ? (
                  <>
                    <Check className="w-5 h-5 text-green-500" />
                    <span>Link Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-5 h-5" />
                    <span>Bagikan</span>
                  </>
                )}
              </button>
            </div>

            <div className="text-sm text-gray-500">
              👁️ Dilihat {invitation.view_count} kali
            </div>
          </div>
        </div>
      </div>

      {showRSVP && (
        <RSVPForm
          invitationId={invitation.id}
          onClose={() => setShowRSVP(false)}
          onSuccess={() => {
            setShowRSVP(false);
            alert('Terima kasih atas konfirmasi Anda!');
          }}
        />
      )}
    </div>
  );
}
