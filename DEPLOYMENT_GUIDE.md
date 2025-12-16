# 🚀 Complete Deployment Guide

Follow these steps to deploy the website from scratch. Total time: ~30 minutes.

## 📋 Checklist Before Starting

- [ ] Computer with internet connection
- [ ] GitHub account (free)
- [ ] Vercel account (free)
- [ ] Supabase account (free)
- [ ] Client's brand information ready

## Step 1: Supabase Setup (10 minutes)

### 1.1 Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click **"Start your project"**
3. Sign in with GitHub
4. Click **"New project"**
5. Fill in:
   - Name: `floral-boutique`
   - Database Password: **Save this!** (generate strong password)
   - Region: Choose closest to you
   - Plan: Free
6. Click **"Create new project"**
7. Wait 2-3 minutes for project to be ready

### 1.2 Run Database Schema

1. In your Supabase project, click **"SQL Editor"** in left sidebar
2. Open `supabase-schema.sql` from project folder
3. Copy entire content (Ctrl+A, Ctrl+C)
4. Paste in Supabase SQL Editor
5. Click **"Run"** (green play button)
6. Should see: "Success. No rows returned"

### 1.3 Get API Keys

1. Click **"Project Settings"** (gear icon in sidebar)
2. Click **"API"** in settings menu
3. Copy and save these values:
   - **Project URL** (looks like: https://abc123.supabase.co)
   - **anon public key** (long string starting with eyJ...)
   - **service_role key** (different long string, also starts with eyJ...)

### 1.4 Verify Storage

1. Click **"Storage"** in left sidebar
2. You should see a bucket named **"images"**
3. Click on it - should be empty (that's fine!)

## Step 2: Project Customization (5 minutes)

### 2.1 Update Brand Information

Edit these files with client's information:

**In `app/layout.tsx`:**
```typescript
title: 'CLIENT_BUSINESS_NAME | Handcrafted Flower Bouquets',
description: 'CUSTOM_DESCRIPTION',
```

**In `components/Hero.tsx`:**
- Change main heading text
- Update tagline

**In `components/Footer.tsx`:**
- Update business name
- Update Instagram handle
- Update email address

**In `.env.local`:**
```env
NEXT_PUBLIC_SITE_NAME=CLIENT_BUSINESS_NAME
```

### 2.2 Set Admin Password

In `.env.local`, set a strong password:
```env
ADMIN_PASSWORD=YourSecurePassword123!
```

**Important:** Share this password with client securely!

## Step 3: GitHub Setup (5 minutes)

### 3.1 Create GitHub Repository

1. Go to [github.com](https://github.com)
2. Click **"New repository"** (green button)
3. Fill in:
   - Name: `floral-boutique-CLIENT_NAME`
   - Description: "Flower bouquet business website"
   - **Make sure it's PUBLIC** (for free deployment)
   - Don't add README, .gitignore, or license
4. Click **"Create repository"**

### 3.2 Push Code to GitHub

Open terminal in project folder and run:

```bash
git init
git add .
git commit -m "Initial commit - Floral Boutique Website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git push -u origin main
```

Replace `YOUR_USERNAME` and `REPO_NAME` with your actual values.

## Step 4: Vercel Deployment (10 minutes)

### 4.1 Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"** (use GitHub login)
3. Authorize Vercel to access your GitHub account
4. Click **"New Project"**
5. Select your `floral-boutique` repository
6. Click **"Import"**

### 4.2 Configure Environment Variables

**CRITICAL: Add all environment variables before deploying!**

Click **"Environment Variables"** and add these:

```
NEXT_PUBLIC_SUPABASE_URL = [Your Supabase Project URL]
NEXT_PUBLIC_SUPABASE_ANON_KEY = [Your anon public key]
SUPABASE_SERVICE_ROLE_KEY = [Your service_role key]
ADMIN_PASSWORD = [Your secure admin password]
NEXT_PUBLIC_SITE_URL = [Leave empty for now]
NEXT_PUBLIC_SITE_NAME = [Client Business Name]
```

For each variable:
1. Paste **name** in first box
2. Paste **value** in second box
3. Check all three environments (Production, Preview, Development)
4. Click **"Add"**

### 4.3 Deploy

1. After adding all variables, click **"Deploy"**
2. Wait 2-3 minutes for build to complete
3. Look for "Congratulations!" message
4. Click **"Visit"** to see your live website!

### 4.4 Update Site URL

1. Copy your Vercel URL (looks like: `floral-boutique-abc123.vercel.app`)
2. In Vercel project, go to **Settings → Environment Variables**
3. Find `NEXT_PUBLIC_SITE_URL`
4. Edit it and paste: `https://your-vercel-url.vercel.app`
5. Redeploy: Go to **Deployments**, click ⋯ on latest deployment, click **"Redeploy"**

## Step 5: Custom Domain (Optional, 5 minutes)

### 5.1 Add Custom Domain

1. In Vercel project, go to **Settings → Domains**
2. Click **"Add"**
3. Enter client's domain: `www.clientdomain.com`
4. Follow instructions to update DNS records
5. Wait 5-30 minutes for verification

### 5.2 Update Environment Variable

After domain is active:
1. Update `NEXT_PUBLIC_SITE_URL` to `https://www.clientdomain.com`
2. Redeploy

## Step 6: Testing (5 minutes)

### 6.1 Test Customer Flow

1. Visit website
2. Scroll through all sections
3. Fill out order form
4. Submit inquiry
5. Verify "Thank You" message

### 6.2 Test Admin Panel

1. Visit `your-website.com/admin/login`
2. Enter admin password
3. Verify inquiry appears
4. Test status changes
5. Upload a test photo
6. Verify photo appears on main site

### 6.3 Mobile Testing

1. Open website on phone
2. Test all features
3. Test admin panel on phone
4. Verify everything is responsive

## Step 7: Client Handoff

### 7.1 Document Everything

Create a document with:
- Website URL
- Admin panel URL
- Admin password
- Supabase dashboard URL
- Vercel dashboard URL
- Your contact information

### 7.2 Training Session

Schedule 30-minute call to:
- Show how to access admin panel
- Demonstrate order management
- Teach photo upload process
- Answer questions
- Walk through CLIENT_GUIDE.md

### 7.3 Send Resources

Email client:
- Website URL
- Admin login credentials
- CLIENT_GUIDE.md as PDF
- Your contact info for support
- Recommended to bookmark admin URL

## 🔒 Security Checklist

- [ ] Admin password is strong (12+ characters)
- [ ] Supabase RLS policies are enabled
- [ ] Environment variables are set correctly
- [ ] No sensitive data in GitHub repo
- [ ] Client knows not to share admin password

## 📊 Post-Deployment Monitoring

### Week 1
- Check website daily for issues
- Monitor Vercel logs
- Ensure client can access admin panel
- Test all features

### Week 2-4
- Check in with client weekly
- Ask if they need help
- Monitor website analytics
- Backup Supabase database

## 🐛 Common Deployment Issues

### Build fails on Vercel
- Check all environment variables are added
- Verify no syntax errors in code
- Check Vercel build logs for specific error

### Can't log into admin panel
- Verify ADMIN_PASSWORD is set correctly
- Clear browser cookies
- Try incognito mode

### Images not displaying
- Check Supabase storage bucket exists
- Verify image URLs are correct
- Check Supabase storage policies

### Form submissions not working
- Verify Supabase tables exist
- Check RLS policies
- Look at browser console for errors

## 📞 Support Plan

**Month 1:** Free support for any issues
**Month 2-3:** Available for urgent issues
**Ongoing:** Maintenance contract (optional)

## ✅ Deployment Complete!

You've successfully deployed a production-ready website! 🎉

**Website is live at:** [Your Vercel URL]
**Admin panel at:** [Your Vercel URL]/admin/login

---

**Next Steps:**
1. Train client on admin panel
2. Monitor for any issues
3. Collect feedback
4. Plan future enhancements
