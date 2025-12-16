'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { 
  Flower2, LogOut, Upload, Image as ImageIcon, 
  Phone, Calendar, DollarSign, Palette, 
  CheckCircle, Clock, XCircle, Trash2 
} from 'lucide-react'
import { 
  getInquiries, updateInquiryStatus, uploadImage, 
  addGalleryImage, getGalleryImages, deleteGalleryImage,
  type Inquiry, type GalleryImage 
} from '@/lib/supabase'
import { formatDate, formatPhoneNumber, getStatusColor, getStatusLabel } from '@/lib/utils'

export default function AdminDashboard() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'inquiries' | 'gallery'>('inquiries')
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([])
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isUploading, setIsUploading] = useState(false)

  useEffect(() => {
    checkAuth()
    loadData()
  }, [])

  const checkAuth = async () => {
    const response = await fetch('/api/admin/check')
    if (!response.ok) {
      router.push('/admin/login')
    }
  }

  const loadData = async () => {
    try {
      const [inquiriesData, galleryData] = await Promise.all([
        getInquiries(),
        getGalleryImages(),
      ])
      setInquiries(inquiriesData)
      setGalleryImages(galleryData)
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin/login')
  }

  const handleStatusChange = async (inquiryId: string, newStatus: Inquiry['status']) => {
    try {
      await updateInquiryStatus(inquiryId, newStatus)
      await loadData()
      setSelectedInquiry(null)
    } catch (error) {
      console.error('Error updating status:', error)
      alert('Failed to update status')
    }
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file')
      return
    }

    setIsUploading(true)
    try {
      const imageUrl = await uploadImage(file)
      await addGalleryImage({
        image_url: imageUrl,
        title: 'Beautiful Bouquet',
        price_range: '₹1000 - ₹1500',
        category: 'Custom',
        is_featured: false,
        display_order: galleryImages.length,
      })
      await loadData()
      alert('Image uploaded successfully!')
    } catch (error) {
      console.error('Error uploading image:', error)
      alert('Failed to upload image')
    } finally {
      setIsUploading(false)
    }
  }

  const handleDeleteImage = async (imageId: string) => {
    if (!confirm('Are you sure you want to delete this image?')) return

    try {
      await deleteGalleryImage(imageId)
      await loadData()
    } catch (error) {
      console.error('Error deleting image:', error)
      alert('Failed to delete image')
    }
  }

  const getInquiriesByStatus = (status: Inquiry['status']) => {
    return inquiries.filter((inq) => inq.status === status)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner w-12 h-12"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Header */}
      <header className="bg-white border-b border-sage-200 sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Flower2 className="text-sage-600" size={28} />
              <span className="text-xl font-display font-medium text-gray-900">
                Admin Dashboard
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-gray-600 hover:text-sage-600 transition-colors"
            >
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-white border-b border-sage-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab('inquiries')}
              className={`py-4 border-b-2 font-medium transition-colors ${
                activeTab === 'inquiries'
                  ? 'border-sage-600 text-sage-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Inquiries ({inquiries.length})
            </button>
            <button
              onClick={() => setActiveTab('gallery')}
              className={`py-4 border-b-2 font-medium transition-colors ${
                activeTab === 'gallery'
                  ? 'border-sage-600 text-sage-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Gallery ({galleryImages.length})
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'inquiries' ? (
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { label: 'New', count: getInquiriesByStatus('new').length, color: 'rose' },
                { label: 'Contacted', count: getInquiriesByStatus('contacted').length, color: 'gold' },
                { label: 'Completed', count: getInquiriesByStatus('completed').length, color: 'sage' },
                { label: 'Total', count: inquiries.length, color: 'gray' },
              ].map((stat) => (
                <div key={stat.label} className="card">
                  <div className="text-sm text-gray-600 mb-1">{stat.label}</div>
                  <div className="text-3xl font-display font-medium text-gray-900">
                    {stat.count}
                  </div>
                </div>
              ))}
            </div>

            {/* Inquiries List */}
            {inquiries.length === 0 ? (
              <div className="card text-center py-12">
                <p className="text-gray-500">No inquiries yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {inquiries.map((inquiry) => (
                  <motion.div
                    key={inquiry.id}
                    className="card cursor-pointer hover:shadow-xl"
                    onClick={() => setSelectedInquiry(inquiry)}
                    whileHover={{ scale: 1.01 }}
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-display font-medium text-gray-900">
                            {inquiry.customer_name}
                          </h3>
                          <span className={`text-xs px-2 py-1 rounded-full border ${getStatusColor(inquiry.status)}`}>
                            {getStatusLabel(inquiry.status)}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <Phone size={14} />
                            {formatPhoneNumber(inquiry.customer_phone)}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar size={14} />
                            {inquiry.occasion}
                          </div>
                          <div className="flex items-center gap-1">
                            <DollarSign size={14} />
                            {inquiry.budget_range}
                          </div>
                          <div className="flex items-center gap-1">
                            <Palette size={14} />
                            {inquiry.preferred_colors}
                          </div>
                        </div>
                      </div>
                      <div className="text-sm text-gray-500">
                        {formatDate(inquiry.created_at)}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {/* Upload Section */}
            <div className="card">
              <h3 className="text-xl font-display font-medium text-gray-900 mb-4">
                Upload New Image
              </h3>
              <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-sage-300 rounded-xl cursor-pointer hover:border-sage-400 transition-colors">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  {isUploading ? (
                    <div className="spinner w-12 h-12 mb-4"></div>
                  ) : (
                    <Upload className="text-sage-400 mb-4" size={48} />
                  )}
                  <p className="mb-2 text-sm text-gray-600">
                    <span className="font-semibold">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-gray-500">PNG, JPG (MAX. 5MB)</p>
                </div>
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={isUploading}
                />
              </label>
            </div>

            {/* Gallery Images */}
            {galleryImages.length === 0 ? (
              <div className="card text-center py-12">
                <ImageIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No images in gallery yet</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {galleryImages.map((image) => (
                  <div key={image.id} className="relative group">
                    <img
                      src={image.image_url}
                      alt={image.title}
                      className="w-full aspect-square object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center">
                      <button
                        onClick={() => handleDeleteImage(image.id)}
                        className="bg-rose-500 text-white p-2 rounded-full hover:bg-rose-600 transition-colors"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Inquiry Detail Modal */}
      {selectedInquiry && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setSelectedInquiry(null)}
        >
          <motion.div
            className="card max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-display font-medium text-gray-900">
                Order Details
              </h3>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XCircle size={24} />
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="text-sm font-medium text-gray-700">Customer Name</label>
                <p className="text-lg text-gray-900">{selectedInquiry.customer_name}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Phone Number</label>
                <p className="text-lg text-gray-900">{formatPhoneNumber(selectedInquiry.customer_phone)}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">Occasion</label>
                  <p className="text-gray-900">{selectedInquiry.occasion}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Budget</label>
                  <p className="text-gray-900">{selectedInquiry.budget_range}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">Preferred Colors</label>
                  <p className="text-gray-900">{selectedInquiry.preferred_colors}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Delivery Date</label>
                  <p className="text-gray-900">{selectedInquiry.delivery_date}</p>
                </div>
              </div>
              {selectedInquiry.special_requirements && (
                <div>
                  <label className="text-sm font-medium text-gray-700">Special Requirements</label>
                  <p className="text-gray-900">{selectedInquiry.special_requirements}</p>
                </div>
              )}
              <div>
                <label className="text-sm font-medium text-gray-700">Submitted On</label>
                <p className="text-gray-900">{formatDate(selectedInquiry.created_at)}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => handleStatusChange(selectedInquiry.id, 'contacted')}
                className="btn btn-secondary flex-1 flex items-center justify-center gap-2"
                disabled={selectedInquiry.status === 'contacted'}
              >
                <Clock size={18} />
                Mark Contacted
              </button>
              <button
                onClick={() => handleStatusChange(selectedInquiry.id, 'completed')}
                className="btn btn-primary flex-1 flex items-center justify-center gap-2"
                disabled={selectedInquiry.status === 'completed'}
              >
                <CheckCircle size={18} />
                Mark Completed
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
