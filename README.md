# 🌸 Floral Boutique - Handcrafted Flower Bouquets Website

A beautiful, modern website for a custom flower bouquet business with admin panel for managing orders and gallery.

## ✨ Features

### Customer Features
- **Stunning Landing Page** with elegant animations
- **Photo Gallery** with lightbox view
- **Custom Order Form** with validation
- **Mobile-First Design** - works perfectly on all devices
- **Fast & SEO Optimized**

### Admin Features
- **Secure Admin Panel** with password protection
- **Order Management** - view and track customer inquiries
- **Status Tracking** - mark orders as New/Contacted/Completed
- **Photo Upload** - easily add new bouquet photos
- **Gallery Management** - delete photos as needed
- **Mobile-Friendly** admin interface

## 🎨 Design Highlights

- **Elegant Typography** - Cormorant Garamond, Inter, Playfair Display
- **Beautiful Color Palette** - Sage Green, Rose Blush, Gold accents
- **Smooth Animations** - Framer Motion for delightful interactions
- **Modern UI** - Glass morphism, gradients, and soft shadows

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- A Supabase account (free tier works great)
- Basic knowledge of terminal/command prompt

### Step 1: Clone and Install

```bash
cd floral-boutique
npm install
```

### Step 2: Supabase Setup

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to be ready (takes ~2 minutes)
3. Go to **Project Settings** → **API**
4. Copy your **Project URL** and **anon public** key
5. Go to **SQL Editor** in Supabase dashboard
6. Copy the entire content of `supabase-schema.sql`
7. Paste and run it in the SQL Editor
8. Go to **Storage** and verify the `images` bucket was created

### Step 3: Environment Variables

1. Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

2. Fill in your values in `.env.local`:
```env
# From Supabase Project Settings → API
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Set a strong admin password
ADMIN_PASSWORD=your-secure-password-here

# Optional: Email setup (for notifications)
RESEND_API_KEY=your-resend-key-if-using
ADMIN_EMAIL=your-email@example.com

# For local development
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=Floral Boutique
```

### Step 4: Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser!

## 📱 Testing the Website

### Customer Side
1. Visit http://localhost:3000
2. Browse the gallery
3. Fill out the order form
4. Submit an inquiry

### Admin Side
1. Visit http://localhost:3000/admin/login
2. Enter your admin password (from `.env.local`)
3. View inquiries and manage orders
4. Upload photos to the gallery

## 🌐 Deployment to Vercel (FREE!)

### Step 1: Push to GitHub

1. Create a new repository on GitHub
2. Push your code:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **"New Project"**
3. Select your repository
4. Add environment variables (copy from `.env.local`)
5. Click **"Deploy"**
6. Wait 2-3 minutes for deployment to complete
7. Your site is live! 🎉

### Step 3: Custom Domain (Optional)

1. In Vercel project settings, go to **Domains**
2. Add your custom domain
3. Update DNS records as instructed
4. Wait for verification (usually 5-10 minutes)

## 📝 Customization Guide

### Changing Brand Name & Details

**Update in these files:**
- `app/layout.tsx` - Site metadata
- `components/Hero.tsx` - Main heading
- `components/Footer.tsx` - Brand name and contact info
- `.env.local` - `NEXT_PUBLIC_SITE_NAME`

### Changing Colors

Edit `tailwind.config.js`:
```javascript
colors: {
  sage: { /* Your primary color */ },
  rose: { /* Your secondary color */ },
  gold: { /* Your accent color */ },
}
```

### Adding Instagram Link

Edit `components/Footer.tsx`:
```javascript
<a href="https://instagram.com/YOUR_HANDLE">
```

### Changing Contact Email

Edit `components/Footer.tsx`:
```javascript
<a href="mailto:YOUR_EMAIL@example.com">
```

## 🎯 Using the Admin Panel

### Managing Inquiries

1. **New Orders** appear with a red badge
2. Click on any inquiry to view full details
3. Use **"Mark Contacted"** after you call the customer
4. Use **"Mark Completed"** after delivery
5. Customer phone numbers are formatted and clickable

### Managing Gallery

1. Click the **"Gallery"** tab
2. Click the upload area or drag & drop images
3. Images appear instantly on the website
4. Hover over images and click trash icon to delete
5. Keep gallery between 15-25 photos for best performance

## 🔒 Security Best Practices

1. **Change admin password regularly**
2. **Use strong passwords** (12+ characters, mix of letters, numbers, symbols)
3. **Don't commit `.env.local`** to GitHub (it's already in `.gitignore`)
4. **Enable 2FA** on your Supabase and Vercel accounts
5. **Backup your database** regularly from Supabase dashboard

## 📊 Analytics (Optional)

Vercel provides free analytics:
1. Go to your Vercel project
2. Click **"Analytics"** tab
3. View visitor stats, page views, and performance

## 🐛 Troubleshooting

### "Cannot connect to Supabase"
- Check your Supabase URL and keys in `.env.local`
- Verify your Supabase project is active
- Check if you ran the SQL schema

### "Admin login not working"
- Verify `ADMIN_PASSWORD` in `.env.local`
- Try deleting cookies and trying again
- Check browser console for errors

### "Images not uploading"
- Verify Storage bucket exists in Supabase
- Check storage policies are set correctly
- Ensure image file size < 5MB

### "Form submissions not showing"
- Check inquiries table exists in Supabase
- Verify RLS policies are set correctly
- Check browser console for errors

## 💰 Cost Estimate

- **Hosting (Vercel):** FREE
- **Database (Supabase):** FREE (500MB storage, 2GB bandwidth)
- **Domain (optional):** ~₹800/year
- **Email (optional):** FREE (Resend has free tier)

**Total:** FREE to ₹800/year

## 📱 What the Client Needs to Do

### Weekly Tasks (5 minutes)
- Check admin panel for new inquiries
- Contact customers from inquiries
- Mark orders as completed

### Monthly Tasks (15 minutes)
- Upload 3-5 new photos to gallery
- Delete old/duplicate photos
- Review completed orders

### No Technical Knowledge Required!
Everything is designed to be simple and intuitive.

## 🎓 Client Training Checklist

- [ ] Show how to log into admin panel
- [ ] Demonstrate viewing inquiries
- [ ] Show how to update order status
- [ ] Teach photo upload process
- [ ] Explain how to delete photos
- [ ] Share admin password securely
- [ ] Bookmark admin URL
- [ ] Save emergency contact (you!)

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section above
2. Check browser console for errors (F12 key)
3. Contact the developer (you!)

## 🎨 Color Reference

```
Primary: Sage Green (#9CA986)
Secondary: Rose Blush (#E8D5D1)
Accent: Gold (#C9A96E)
Background: Cream (#FAF7F5)
Text: Charcoal (#2C3333)
```

## 📄 License

This project is custom-built for [Client Name]. All rights reserved.

---

**Built with ❤️ using Next.js, Tailwind CSS, Framer Motion, and Supabase**

**Developer:** Your Name
**Year:** 2024
