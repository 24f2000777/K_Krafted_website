import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function formatPhoneNumber(phone: string) {
  // Format: +91 98765 43210
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.length === 10) {
    return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`
  }
  return phone
}

export function validatePhone(phone: string) {
  const phoneRegex = /^[6-9]\d{9}$/
  const cleaned = phone.replace(/\D/g, '')
  return phoneRegex.test(cleaned)
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function getStatusColor(status: string) {
  switch (status) {
    case 'new':
      return 'bg-rose-100 text-rose-700 border-rose-300'
    case 'contacted':
      return 'bg-gold-100 text-gold-700 border-gold-300'
    case 'completed':
      return 'bg-sage-100 text-sage-700 border-sage-300'
    case 'cancelled':
      return 'bg-gray-100 text-gray-700 border-gray-300'
    default:
      return 'bg-gray-100 text-gray-700 border-gray-300'
  }
}

export function getStatusLabel(status: string) {
  return status.charAt(0).toUpperCase() + status.slice(1)
}
