import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database Types
export interface Inquiry {
  id: string
  created_at: string
  customer_name: string
  customer_phone: string
  occasion: string
  budget_range: string
  preferred_colors: string
  delivery_date: string
  special_requirements?: string
  status: 'new' | 'contacted' | 'completed' | 'cancelled'
  admin_notes?: string
}

export interface GalleryImage {
  id: string
  created_at: string
  image_url: string
  title: string
  price_range: string
  category: string
  is_featured: boolean
  display_order: number
}

// Helper Functions
export async function createInquiry(data: Omit<Inquiry, 'id' | 'created_at' | 'status' | 'admin_notes'>) {
  const { data: inquiry, error } = await supabase
    .from('inquiries')
    .insert([{ ...data, status: 'new' }])
    .select()
    .single()

  if (error) throw error
  return inquiry
}

export async function getInquiries() {
  const { data, error } = await supabase
    .from('inquiries')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data as Inquiry[]
}

export async function updateInquiryStatus(id: string, status: Inquiry['status'], notes?: string) {
  const { error } = await supabase
    .from('inquiries')
    .update({ status, admin_notes: notes })
    .eq('id', id)

  if (error) throw error
}

export async function getGalleryImages() {
  const { data, error } = await supabase
    .from('gallery_images')
    .select('*')
    .order('display_order', { ascending: true })

  if (error) throw error
  return data as GalleryImage[]
}

export async function uploadImage(file: File) {
  const fileExt = file.name.split('.').pop()
  const fileName = `${Math.random()}.${fileExt}`
  const filePath = `gallery/${fileName}`

  const { error: uploadError } = await supabase.storage
    .from('images')
    .upload(filePath, file)

  if (uploadError) throw uploadError

  const { data: { publicUrl } } = supabase.storage
    .from('images')
    .getPublicUrl(filePath)

  return publicUrl
}

export async function addGalleryImage(data: Omit<GalleryImage, 'id' | 'created_at'>) {
  const { data: image, error } = await supabase
    .from('gallery_images')
    .insert([data])
    .select()
    .single()

  if (error) throw error
  return image
}

export async function deleteGalleryImage(id: string) {
  const { error } = await supabase
    .from('gallery_images')
    .delete()
    .eq('id', id)

  if (error) throw error
}
