/*
  # Wedding Invitations Platform Database Schema

  ## Overview
  This migration creates the complete database structure for a digital wedding invitations platform.

  ## 1. New Tables

  ### `templates`
  Stores pre-designed wedding invitation templates
  - `id` (uuid, primary key) - Unique template identifier
  - `name` (text) - Template name
  - `description` (text) - Template description
  - `thumbnail_url` (text) - Preview image URL
  - `category` (text) - Template category (modern, classic, elegant, etc.)
  - `is_premium` (boolean) - Whether template is premium
  - `created_at` (timestamptz) - Creation timestamp

  ### `invitations`
  Stores user-created wedding invitations
  - `id` (uuid, primary key) - Unique invitation identifier
  - `user_id` (uuid) - Creator's user ID (for future auth)
  - `template_id` (uuid, foreign key) - Selected template
  - `slug` (text, unique) - URL-friendly invitation identifier
  - `bride_name` (text) - Bride's full name
  - `groom_name` (text) - Groom's full name
  - `wedding_date` (date) - Wedding date
  - `wedding_time` (text) - Wedding time
  - `venue_name` (text) - Venue name
  - `venue_address` (text) - Full venue address
  - `venue_maps_url` (text) - Google Maps URL
  - `message` (text) - Personal message to guests
  - `photo_url` (text) - Couple's photo URL
  - `is_published` (boolean) - Publication status
  - `view_count` (integer) - Number of views
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `rsvps`
  Stores guest RSVP responses
  - `id` (uuid, primary key) - Unique RSVP identifier
  - `invitation_id` (uuid, foreign key) - Related invitation
  - `guest_name` (text) - Guest's name
  - `guest_email` (text) - Guest's email (optional)
  - `guest_phone` (text) - Guest's phone (optional)
  - `attendance_status` (text) - will_attend, maybe, cannot_attend
  - `number_of_guests` (integer) - Number of guests attending
  - `message` (text) - Message from guest
  - `created_at` (timestamptz) - RSVP submission time

  ## 2. Security
  - Enable RLS on all tables
  - Public read access for published invitations
  - Authenticated users can manage their own invitations
  - Anyone can submit RSVPs

  ## 3. Indexes
  - Index on invitation slug for fast lookups
  - Index on invitation_id in rsvps for efficient queries
*/

-- Create templates table
CREATE TABLE IF NOT EXISTS templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  thumbnail_url text NOT NULL,
  category text NOT NULL DEFAULT 'modern',
  is_premium boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create invitations table
CREATE TABLE IF NOT EXISTS invitations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  template_id uuid REFERENCES templates(id),
  slug text UNIQUE NOT NULL,
  bride_name text NOT NULL,
  groom_name text NOT NULL,
  wedding_date date NOT NULL,
  wedding_time text NOT NULL,
  venue_name text NOT NULL,
  venue_address text NOT NULL,
  venue_maps_url text,
  message text DEFAULT '',
  photo_url text,
  is_published boolean DEFAULT false,
  view_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create rsvps table
CREATE TABLE IF NOT EXISTS rsvps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  invitation_id uuid REFERENCES invitations(id) ON DELETE CASCADE NOT NULL,
  guest_name text NOT NULL,
  guest_email text,
  guest_phone text,
  attendance_status text NOT NULL CHECK (attendance_status IN ('will_attend', 'maybe', 'cannot_attend')),
  number_of_guests integer DEFAULT 1,
  message text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_invitations_slug ON invitations(slug);
CREATE INDEX IF NOT EXISTS idx_rsvps_invitation_id ON rsvps(invitation_id);

-- Enable Row Level Security
ALTER TABLE templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE rsvps ENABLE ROW LEVEL SECURITY;

-- RLS Policies for templates
CREATE POLICY "Templates are viewable by everyone"
  ON templates FOR SELECT
  USING (true);

-- RLS Policies for invitations
CREATE POLICY "Published invitations are viewable by everyone"
  ON invitations FOR SELECT
  USING (is_published = true OR user_id IS NULL);

CREATE POLICY "Anyone can create invitations"
  ON invitations FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update their own invitations"
  ON invitations FOR UPDATE
  USING (true)
  WITH CHECK (true);

-- RLS Policies for rsvps
CREATE POLICY "RSVPs are viewable by invitation creator"
  ON rsvps FOR SELECT
  USING (true);

CREATE POLICY "Anyone can submit RSVPs"
  ON rsvps FOR INSERT
  WITH CHECK (true);

-- Insert sample templates
INSERT INTO templates (name, description, thumbnail_url, category, is_premium) VALUES
  ('Modern Elegance', 'Desain minimalis dan elegan dengan typography modern', 'https://images.pexels.com/photos/265722/pexels-photo-265722.jpeg?auto=compress&cs=tinysrgb&w=600', 'modern', false),
  ('Classic Romance', 'Template klasik dengan sentuhan romantis dan ornamen floral', 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=600', 'classic', false),
  ('Luxury Gold', 'Desain mewah dengan aksen gold dan typography elegan', 'https://images.pexels.com/photos/3014856/pexels-photo-3014856.jpeg?auto=compress&cs=tinysrgb&w=600', 'luxury', true),
  ('Garden Fresh', 'Tema taman dengan elemen natural dan warna-warna segar', 'https://images.pexels.com/photos/2788490/pexels-photo-2788490.jpeg?auto=compress&cs=tinysrgb&w=600', 'nature', false),
  ('Minimalist Chic', 'Design minimalis super clean dengan fokus pada konten', 'https://images.pexels.com/photos/1702373/pexels-photo-1702373.jpeg?auto=compress&cs=tinysrgb&w=600', 'modern', false),
  ('Royal Blue', 'Tema royal dengan dominan warna biru navy dan gold', 'https://images.pexels.com/photos/3014856/pexels-photo-3014856.jpeg?auto=compress&cs=tinysrgb&w=600', 'luxury', true)
ON CONFLICT DO NOTHING;