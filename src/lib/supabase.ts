import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Template = {
  id: string;
  name: string;
  description: string;
  thumbnail_url: string;
  category: string;
  is_premium: boolean;
  created_at: string;
};

export type Invitation = {
  id: string;
  user_id?: string;
  template_id: string;
  slug: string;
  bride_name: string;
  groom_name: string;
  wedding_date: string;
  wedding_time: string;
  venue_name: string;
  venue_address: string;
  venue_maps_url?: string;
  message: string;
  photo_url?: string;
  is_published: boolean;
  view_count: number;
  created_at: string;
  updated_at: string;
};

export type RSVP = {
  id: string;
  invitation_id: string;
  guest_name: string;
  guest_email?: string;
  guest_phone?: string;
  attendance_status: 'will_attend' | 'maybe' | 'cannot_attend';
  number_of_guests: number;
  message: string;
  created_at: string;
};
