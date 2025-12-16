# Floral Boutique - Complete Project Structure

## Tech Stack
- **Frontend**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS + Custom CSS (beautiful animations)
- **Backend**: Supabase (Auth, Database, Storage)
- **Email**: Resend API
- **Deployment**: Vercel (Free)
- **Analytics**: Vercel Analytics (Free)

## Features

### Customer Side:
✅ Stunning landing page with hero section
✅ Elegant photo gallery with lightbox
✅ Smooth contact form with validation
✅ Mobile-first responsive design
✅ Beautiful animations & transitions
✅ Fast loading (optimized images)
✅ SEO optimized

### Admin Side:
✅ Secure login (password protected)
✅ Dashboard with inquiry management
✅ Photo upload & management
✅ Inquiry status tracking (New/Contacted/Completed)
✅ Customer details & notes
✅ Email notifications
✅ Mobile-friendly admin panel
✅ No coding knowledge required

## File Structure
```
floral-boutique/
├── app/
│   ├── page.tsx                 # Landing page
│   ├── admin/
│   │   ├── page.tsx            # Admin dashboard
│   │   ├── login/page.tsx      # Admin login
│   │   └── layout.tsx          # Admin layout
│   ├── api/
│   │   ├── inquiries/route.ts  # Form submission
│   │   └── upload/route.ts     # Photo upload
│   └── layout.tsx              # Root layout
├── components/
│   ├── Hero.tsx                # Hero section
│   ├── Gallery.tsx             # Photo gallery
│   ├── ContactForm.tsx         # Order form
│   ├── AdminDashboard.tsx      # Admin panel
│   └── ...
├── lib/
│   ├── supabase.ts            # Supabase client
│   └── utils.ts               # Helper functions
├── public/
│   └── images/                # Static assets
└── styles/
    └── globals.css            # Global styles
```

## Color Palette
- Primary: Sage Green (#9CA986)
- Secondary: Rose Blush (#E8D5D1)
- Accent: Gold (#C9A96E)
- Neutral: Cream (#FAF7F5)
- Dark: Charcoal (#2C3333)

## Typography
- Display: Cormorant Garamond (elegant serif)
- Body: Inter (clean, readable)
- Accent: Playfair Display

## Deployment
- Push to GitHub
- Connect to Vercel
- Auto-deploys on push
- Custom domain support
