-- Supabase Database Schema for Floral Boutique
-- Run this SQL in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create inquiries table
CREATE TABLE inquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  occasion TEXT NOT NULL,
  budget_range TEXT NOT NULL,
  preferred_colors TEXT NOT NULL,
  delivery_date DATE NOT NULL,
  special_requirements TEXT,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'completed', 'cancelled')),
  admin_notes TEXT
);

-- Create gallery_images table
CREATE TABLE gallery_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  image_url TEXT NOT NULL,
  title TEXT NOT NULL,
  price_range TEXT NOT NULL,
  category TEXT NOT NULL,
  is_featured BOOLEAN DEFAULT false,
  display_order INTEGER DEFAULT 0
);

-- Create indexes for better performance
CREATE INDEX idx_inquiries_status ON inquiries(status);
CREATE INDEX idx_inquiries_created_at ON inquiries(created_at DESC);
CREATE INDEX idx_gallery_display_order ON gallery_images(display_order);

-- Enable Row Level Security (RLS)
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;

-- Create policies for inquiries (anyone can insert, only service role can read/update)
CREATE POLICY "Anyone can insert inquiries"
  ON inquiries FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Service role can view all inquiries"
  ON inquiries FOR SELECT
  USING (auth.role() = 'service_role' OR auth.role() = 'authenticated');

CREATE POLICY "Service role can update inquiries"
  ON inquiries FOR UPDATE
  USING (auth.role() = 'service_role' OR auth.role() = 'authenticated');

-- Create policies for gallery_images
CREATE POLICY "Anyone can view gallery images"
  ON gallery_images FOR SELECT
  USING (true);

CREATE POLICY "Service role can insert gallery images"
  ON gallery_images FOR INSERT
  WITH CHECK (auth.role() = 'service_role' OR auth.role() = 'authenticated');

CREATE POLICY "Service role can update gallery images"
  ON gallery_images FOR UPDATE
  USING (auth.role() = 'service_role' OR auth.role() = 'authenticated');

CREATE POLICY "Service role can delete gallery images"
  ON gallery_images FOR DELETE
  USING (auth.role() = 'service_role' OR auth.role() = 'authenticated');

-- Create storage bucket for images
INSERT INTO storage.buckets (id, name, public)
VALUES ('images', 'images', true);

-- Create storage policies
CREATE POLICY "Anyone can view images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'images');

CREATE POLICY "Authenticated users can upload images"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'images');

CREATE POLICY "Authenticated users can update images"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'images');

CREATE POLICY "Authenticated users can delete images"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'images');

-- Sample data (optional)
INSERT INTO gallery_images (title, price_range, category, image_url, is_featured, display_order)
VALUES 
  ('Rose Elegance', '₹1000 - ₹1500', 'Birthday', 'https://images.unsplash.com/photo-1561181286-d3fee7d55364', true, 1),
  ('Pastel Dreams', '₹1500 - ₹2000', 'Wedding', 'https://images.unsplash.com/photo-1487070183336-b863922373d4', true, 2),
  ('Vibrant Mix', '₹1000 - ₹1500', 'Anniversary', 'https://images.unsplash.com/photo-1502318217862-aa4e294ba657', false, 3);
