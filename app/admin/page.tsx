'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Flower2, LogOut, Upload, Image as ImageIcon, 
  Phone, Calendar, DollarSign, Palette, 
  CheckCircle, Clock, XCircle, Trash2, Filter,
  Search, TrendingUp, Package, Eye, Heart
} from 'lucide-react'
import { 
  getInquiries, updateInquiryStatus, uploadImage, 
  addGalleryImage, getGalleryImages, deleteGalleryImage,
  supabase, type Inquiry, type GalleryImage 
} from '@/lib/supabase'
import { formatDate, formatPhoneNumber, getStatusColor, getStatusLabel } from '@/lib/utils'

type FilterStatus = 'all' | 'new' | 'contacted' | 'completed'

export default function FreshAdminDashboard() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'inquiries' | 'gallery'>('inquiries')
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([])
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null)
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isUploading, setIsUploading] = useState(false)
  const [previewImage, setPreviewImage] = useState<string | null>(null)
  
  // Upload form state
  const [uploadForm, setUploadForm] = useState({
    title: '',
    price_range: '',
    category: 'Custom'
  })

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

  const handleDeleteInquiry = async (inquiryId: string) => {
    if (!confirm('⚠️ Delete this order permanently? This cannot be undone.')) return

    try {
      const { error } = await supabase
        .from('inquiries')
        .delete()
        .eq('id', inquiryId)

      if (error) throw error
      
      await loadData()
      setSelectedInquiry(null)
      alert('✅ Order deleted successfully!')
    } catch (error) {
      console.error('Error deleting inquiry:', error)
      alert('❌ Failed to delete order')
    }
  }

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file')
      return
    }

    // Show preview
    const reader = new FileReader()
    reader.onloadend = () => {
      setPreviewImage(reader.result as string)
    }
    reader.readAsDataURL(file)

    // Upload
    handleImageUpload(file)
  }

  const handleImageUpload = async (file: File) => {
    if (!uploadForm.title || !uploadForm.price_range) {
      alert('⚠️ Please fill in Title and Price Range first!')
      setPreviewImage(null)
      return
    }

    setIsUploading(true)
    try {
      const imageUrl = await uploadImage(file)
      await addGalleryImage({
        image_url: imageUrl,
        title: uploadForm.title,
        price_range: uploadForm.price_range,
        category: uploadForm.category,
        is_featured: false,
        display_order: galleryImages.length,
      })
      await loadData()
      // Reset form
      setUploadForm({
        title: '',
        price_range: '',
        category: 'Custom'
      })
      setPreviewImage(null)
      alert('✅ Image uploaded successfully!')
    } catch (error) {
      console.error('Error uploading image:', error)
      alert('❌ Failed to upload image')
    } finally {
      setIsUploading(false)
    }
  }

  const handleDeleteImage = async (imageId: string) => {
    if (!confirm('Delete this image from gallery?')) return

    try {
      await deleteGalleryImage(imageId)
      await loadData()
    } catch (error) {
      console.error('Error deleting image:', error)
      alert('Failed to delete image')
    }
  }

  const getFilteredInquiries = () => {
    let filtered = inquiries
    
    if (filterStatus !== 'all') {
      filtered = filtered.filter(inq => inq.status === filterStatus)
    }
    
    if (searchQuery) {
      filtered = filtered.filter(inq => 
        inq.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inq.customer_phone.includes(searchQuery)
      )
    }
    
    return filtered
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center gradient-mesh">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="relative">
            <div className="spinner mx-auto mb-4" />
            <Flower2 className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-rose-400" size={32} />
          </div>
          <p className="text-gray-600 text-lg">Loading your boutique...</p>
        </motion.div>
      </div>
    )
  }

  const filteredInquiries = getFilteredInquiries()
  const stats = {
    new: inquiries.filter(i => i.status === 'new').length,
    contacted: inquiries.filter(i => i.status === 'contacted').length,
    completed: inquiries.filter(i => i.status === 'completed').length,
    total: inquiries.length
  }

  return (
    <div className="min-h-screen gradient-mesh">
      {/* Soft Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-rose-100 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div 
              className="flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-300 to-peach-300 flex items-center justify-center shadow-md">
                <Flower2 className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-xl font-display font-semibold text-gray-800">Floral Boutique</h1>
                <p className="text-xs text-rose-500">Admin Dashboard</p>
              </div>
            </motion.div>

            {/* Stats Preview */}
            <div className="hidden md:flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-50 border border-rose-100">
                <TrendingUp className="text-rose-500" size={16} />
                <span className="text-gray-700 text-sm font-medium">{stats.total} Orders</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-peach-50 border border-peach-100">
                <Package className="text-peach-500" size={16} />
                <span className="text-gray-700 text-sm font-medium">{galleryImages.length} Bouquets</span>
              </div>
            </div>

            {/* Logout */}
            <motion.button
              onClick={handleLogout}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 transition-all duration-300"
            >
              <LogOut size={18} />
              <span className="hidden sm:inline">Logout</span>
            </motion.button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="border-b border-gray-200 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex gap-1">
            {[
              { id: 'inquiries', label: 'Orders', count: stats.total, icon: Package },
              { id: 'gallery', label: 'Gallery', count: galleryImages.length, icon: ImageIcon }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`relative px-6 py-4 font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'text-rose-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <div className="flex items-center gap-2">
                  <tab.icon size={18} />
                  <span>{tab.label}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs ${
                    activeTab === tab.id 
                      ? 'bg-rose-100 text-rose-700' 
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {tab.count}
                  </span>
                </div>
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-rose-400 to-peach-400"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'inquiries' ? (
            <motion.div
              key="inquiries"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Stats Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'New Orders', value: stats.new, icon: Clock, color: 'rose', status: 'new' as FilterStatus },
                  { label: 'In Progress', value: stats.contacted, icon: Phone, color: 'amber', status: 'contacted' as FilterStatus },
                  { label: 'Completed', value: stats.completed, icon: CheckCircle, color: 'emerald', status: 'completed' as FilterStatus },
                  { label: 'Total Orders', value: stats.total, icon: Package, color: 'gray', status: 'all' as FilterStatus },
                ].map((stat, index) => (
                  <motion.button
                    key={stat.label}
                    onClick={() => setFilterStatus(stat.status)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className={`card transition-all duration-300 ${
                      filterStatus === stat.status
                        ? 'ring-2 ring-rose-300 shadow-lg bg-gradient-to-br from-white to-rose-50'
                        : 'hover:shadow-xl'
                    }`}
                  >
                    <stat.icon className={`mb-3 text-${stat.color}-500`} size={24} />
                    <div className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </motion.button>
                ))}
              </div>

              {/* Search & Filter Bar */}
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Search by name or phone..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input pl-12"
                  />
                </div>
                {filterStatus !== 'all' && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    onClick={() => setFilterStatus('all')}
                    className="flex items-center gap-2 px-4 py-3 rounded-xl bg-rose-100 border border-rose-200 text-rose-700 hover:bg-rose-200 transition-all"
                  >
                    <Filter size={18} />
                    <span className="capitalize">{filterStatus}</span>
                    <XCircle size={16} />
                  </motion.button>
                )}
              </div>

              {/* Orders List */}
              {filteredInquiries.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-20 card"
                >
                  <Package className="w-20 h-20 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">
                    {searchQuery ? 'No orders match your search' : `No ${filterStatus !== 'all' ? filterStatus : ''} orders`}
                  </p>
                </motion.div>
              ) : (
                <div className="space-y-4">
                  {filteredInquiries.map((inquiry, index) => (
                    <motion.div
                      key={inquiry.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.02, x: 5 }}
                      onClick={() => setSelectedInquiry(inquiry)}
                      className="card cursor-pointer hover:shadow-xl hover:border-rose-200 group"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <h3 className="text-xl font-semibold text-gray-800 group-hover:text-rose-600 transition-colors">
                              {inquiry.customer_name}
                            </h3>
                            <span className={`${
                              inquiry.status === 'new' ? 'badge-new' :
                              inquiry.status === 'contacted' ? 'badge-contacted' :
                              'badge-completed'
                            }`}>
                              {getStatusLabel(inquiry.status)}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <Phone size={14} className="text-rose-400" />
                              <span>{formatPhoneNumber(inquiry.customer_phone)}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar size={14} className="text-rose-400" />
                              <span>{inquiry.occasion}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <DollarSign size={14} className="text-rose-400" />
                              <span>{inquiry.budget_range}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Palette size={14} className="text-rose-400" />
                              <span>{inquiry.preferred_colors}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-sm text-gray-500">
                            {formatDate(inquiry.created_at)}
                          </div>
                          <Eye className="text-gray-400 group-hover:text-rose-400 transition-colors" size={20} />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Upload Section */}
              <div className="card bg-gradient-to-br from-white to-rose-50/30 border-rose-100">
                <h3 className="text-2xl font-display font-semibold text-gray-800 mb-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-400 to-peach-400 flex items-center justify-center shadow-md">
                    <Upload size={20} className="text-white" />
                  </div>
                  Upload New Bouquet
                </h3>
                
                {/* Upload Form - 3 Fields */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-2">
                      Bouquet Title *
                    </label>
                    <input
                      type="text"
                      value={uploadForm.title}
                      onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                      placeholder="e.g., Red Rose Elegance"
                      className="input"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-2">
                      Price Range * (Custom!)
                    </label>
                    <input
                      type="text"
                      value={uploadForm.price_range}
                      onChange={(e) => setUploadForm({ ...uploadForm, price_range: e.target.value })}
                      placeholder="e.g., ₹1200 - ₹1800"
                      className="input"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-2">
                      Category
                    </label>
                    <select
                      value={uploadForm.category}
                      onChange={(e) => setUploadForm({ ...uploadForm, category: e.target.value })}
                      className="input"
                    >
                      <option>Custom</option>
                      <option>Birthday</option>
                      <option>Anniversary</option>
                      <option>Wedding</option>
                      <option>Valentine's Day</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                {/* Image Upload Area */}
                <label className="relative block cursor-pointer group">
                  <div className="relative h-64 rounded-2xl border-2 border-dashed border-rose-200 hover:border-rose-400 transition-all duration-300 overflow-hidden bg-white">
                    {previewImage ? (
                      <div className="relative h-full">
                        <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                          {isUploading ? (
                            <div className="text-center">
                              <div className="spinner mx-auto mb-2" />
                              <p className="text-white">Uploading...</p>
                            </div>
                          ) : (
                            <div className="text-white">Click to change image</div>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center text-gray-400 group-hover:text-rose-400 transition-colors">
                        <Upload className="mb-4" size={48} />
                        <p className="text-lg font-medium">Click to upload image</p>
                        <p className="text-sm mt-2">PNG, JPG up to 5MB</p>
                      </div>
                    )}
                  </div>
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageSelect}
                    disabled={isUploading}
                  />
                </label>

                <p className="text-gray-600 text-sm mt-4 text-center">
                  💡 Fill in Title and Price first, then upload your image
                </p>
              </div>

              {/* Gallery Grid */}
              {galleryImages.length === 0 ? (
                <div className="text-center py-20 card">
                  <ImageIcon className="w-20 h-20 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">No bouquets yet</p>
                  <p className="text-gray-400 text-sm mt-2">Upload your first creation above</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {galleryImages.map((image, index) => (
                    <motion.div
                      key={image.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className="relative group aspect-square rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all"
                    >
                      <img
                        src={image.image_url}
                        alt={image.title}
                        className="w-full h-full object-cover"
                      />
                      
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <h4 className="text-white font-semibold mb-1">{image.title}</h4>
                          <p className="text-rose-200 text-sm font-medium">{image.price_range}</p>
                          <p className="text-white/70 text-xs mt-1">{image.category}</p>
                        </div>
                      </div>

                      {/* Delete Button */}
                      <button
                        onClick={() => handleDeleteImage(image.id)}
                        className="absolute top-3 right-3 w-10 h-10 rounded-xl bg-red-500/90 backdrop-blur-sm text-white opacity-0 group-hover:opacity-100 hover:bg-red-600 transition-all duration-300 flex items-center justify-center shadow-lg"
                      >
                        <Trash2 size={18} />
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Order Detail Modal */}
      <AnimatePresence>
        {selectedInquiry && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedInquiry(null)}
          >
            <motion.div
              className="relative max-w-3xl w-full max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl"
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 z-10 bg-gradient-to-r from-rose-50 to-peach-50 border-b border-rose-100 p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-3xl font-display font-semibold text-gray-800 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-400 to-peach-400 flex items-center justify-center shadow-md">
                      <Package size={24} className="text-white" />
                    </div>
                    Order Details
                  </h3>
                  <button
                    onClick={() => setSelectedInquiry(null)}
                    className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 transition-all flex items-center justify-center"
                  >
                    <XCircle size={24} />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Customer Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="card bg-gradient-to-br from-white to-rose-50/30">
                    <label className="text-gray-600 text-sm block mb-1">Customer Name</label>
                    <p className="text-gray-800 text-xl font-semibold">{selectedInquiry.customer_name}</p>
                  </div>
                  <div className="card bg-gradient-to-br from-white to-peach-50/30">
                    <label className="text-gray-600 text-sm block mb-1">Phone Number</label>
                    <a 
                      href={`tel:${selectedInquiry.customer_phone}`}
                      className="text-rose-600 text-xl font-semibold hover:text-rose-700 flex items-center gap-2"
                    >
                      <Phone size={18} />
                      {formatPhoneNumber(selectedInquiry.customer_phone)}
                    </a>
                  </div>
                </div>

                {/* Order Details */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    { label: 'Occasion', value: selectedInquiry.occasion, icon: Calendar },
                    { label: 'Budget', value: selectedInquiry.budget_range, icon: DollarSign },
                    { label: 'Colors', value: selectedInquiry.preferred_colors, icon: Palette },
                    { label: 'Delivery', value: selectedInquiry.delivery_date, icon: Package },
                    { label: 'Status', value: getStatusLabel(selectedInquiry.status), icon: CheckCircle },
                    { label: 'Submitted', value: formatDate(selectedInquiry.created_at), icon: Clock }
                  ].map((item) => (
                    <div key={item.label} className="card bg-white">
                      <div className="flex items-center gap-2 text-gray-600 text-sm mb-1">
                        <item.icon size={14} className="text-rose-400" />
                        <label>{item.label}</label>
                      </div>
                      <p className="text-gray-800 font-medium">{item.value}</p>
                    </div>
                  ))}
                </div>

                {/* Special Requirements */}
                {selectedInquiry.special_requirements && (
                  <div className="card bg-gradient-to-br from-white to-sage-50/30">
                    <label className="text-gray-600 text-sm block mb-2">Special Requirements</label>
                    <p className="text-gray-800">{selectedInquiry.special_requirements}</p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => handleStatusChange(selectedInquiry.id, 'contacted')}
                    disabled={selectedInquiry.status === 'contacted' || selectedInquiry.status === 'completed'}
                    className="flex-1 px-6 py-4 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-700 border border-amber-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium flex items-center justify-center gap-2"
                  >
                    <Clock size={20} />
                    Mark Contacted
                  </button>
                  <button
                    onClick={() => handleStatusChange(selectedInquiry.id, 'completed')}
                    disabled={selectedInquiry.status === 'completed'}
                    className="flex-1 px-6 py-4 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-700 border border-emerald-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium flex items-center justify-center gap-2"
                  >
                    <CheckCircle size={20} />
                    Mark Completed
                  </button>
                  {selectedInquiry.status === 'completed' && (
                    <button
                      onClick={() => handleDeleteInquiry(selectedInquiry.id)}
                      className="px-6 py-4 rounded-xl bg-red-100 hover:bg-red-200 text-red-700 border border-red-200 transition-all font-medium flex items-center gap-2"
                    >
                      <Trash2 size={20} />
                      Delete
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
