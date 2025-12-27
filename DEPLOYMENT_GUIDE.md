# Deployment Guide - Mud House Auli Website

## 🚀 Quick Deployment Options

### Option 1: Vercel (Recommended - Easiest) ⭐

**Vercel is made by the Next.js team and offers the easiest deployment:**

#### Steps:
1. **Create a Vercel account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub, GitLab, or email

2. **Prepare your project**
   ```bash
   # Make sure your code is committed to Git
   git init
   git add .
   git commit -m "Initial commit"
   ```

3. **Push to GitHub** (if not already)
   - Create a new repository on GitHub
   - Push your code:
     ```bash
     git remote add origin https://github.com/yourusername/mud-house-auli.git
     git branch -M main
     git push -u origin main
     ```

4. **Deploy on Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Click "Import Project"
   - Select your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"
   - Wait 2-3 minutes - Done! 🎉

5. **Custom Domain (Optional)**
   - In Vercel dashboard, go to your project → Settings → Domains
   - Add your custom domain (e.g., mudhouseauli.com)
   - Follow DNS configuration instructions

**Advantages:**
- ✅ Free for personal projects
- ✅ Automatic HTTPS
- ✅ Auto-deploys on every Git push
- ✅ Fast global CDN
- ✅ Zero configuration needed
- ✅ Free custom domain support

---

### Option 2: Netlify

#### Steps:
1. **Create Netlify account**
   - Go to [netlify.com](https://netlify.com)
   - Sign up with GitHub, GitLab, or email

2. **Build settings**
   - Build command: `npm run build`
   - Publish directory: `.next`

3. **Deploy**
   - Connect your GitHub repository
   - Netlify will auto-detect settings
   - Click "Deploy site"

**Advantages:**
- ✅ Free tier available
- ✅ Easy deployment
- ✅ Good performance

---

### Option 3: Traditional Hosting (cPanel/Shared Hosting)

#### Steps:
1. **Build the project locally**
   ```bash
   npm run build
   ```

2. **Export static site** (if using static export)
   - Add to `next.config.js`:
     ```js
     output: 'export'
     ```
   - Run: `npm run build`
   - Upload the `out` folder to your hosting

3. **Or use Node.js hosting**
   - Upload entire project
   - Run `npm install` on server
   - Use PM2 or similar to run: `npm start`

---

## 📋 Pre-Deployment Checklist

Before deploying, make sure:

- [ ] All images are in the correct folders
- [ ] Contact information is correct (phone, email, WhatsApp)
- [ ] Google Maps location is set correctly
- [ ] All components are working
- [ ] Test locally with `npm run build` (should complete without errors)

## 🔧 Build Commands

```bash
# Install dependencies (if not done)
npm install

# Build the project (test locally first)
npm run build

# Start production server locally (to test)
npm start
```

## 🌐 Domain Setup (After Deployment)

### For Vercel:
1. Go to Project Settings → Domains
2. Add your domain (e.g., mudhouseauli.com)
3. Add DNS records as instructed:
   - Add A record pointing to Vercel IPs, OR
   - Add CNAME record pointing to your Vercel URL

### DNS Records Example:
```
Type: CNAME
Name: www
Value: your-project.vercel.app
```

## 📦 Environment Variables (if needed later)

If you need to add environment variables:
- **Vercel**: Project Settings → Environment Variables
- **Netlify**: Site Settings → Environment Variables

Currently, your project doesn't require any environment variables!

## 🎯 Recommended: Vercel Deployment

**Why Vercel?**
- Made by Next.js creators
- Zero configuration
- Automatic deployments
- Free SSL certificate
- Fast global CDN
- Perfect for Next.js projects

### Quick Vercel Deployment Steps:

1. Install Vercel CLI (optional, for command line):
   ```bash
   npm i -g vercel
   ```

2. Deploy from command line:
   ```bash
   vercel
   ```
   - Follow the prompts
   - Done!

OR

1. Use the web interface:
   - Go to vercel.com
   - Import from GitHub
   - Deploy with one click!

## 🔍 Testing Your Deployment

After deployment:
1. ✅ Check all pages load correctly
2. ✅ Test navigation menu
3. ✅ Verify contact links work (phone, email, WhatsApp)
4. ✅ Test Google Maps location
5. ✅ Check images load correctly
6. ✅ Test on mobile devices
7. ✅ Verify gallery carousel works
8. ✅ Test contact form

## 🆘 Troubleshooting

**Build errors?**
- Run `npm run build` locally first to check for errors
- Make sure all dependencies are installed
- Check for TypeScript errors

**Images not showing?**
- Make sure all images are in the `public` folder
- Check image paths are correct (case-sensitive on some servers)

**404 errors?**
- Make sure you're using Next.js server (not static export)
- Check routing is correct

## 📞 Need Help?

- Vercel Docs: https://vercel.com/docs
- Next.js Deployment: https://nextjs.org/docs/deployment
- Vercel Support: support@vercel.com

---

## 🎉 Recommended Quick Start (Vercel)

**Easiest way:**

1. Push code to GitHub
2. Go to vercel.com
3. Click "Import Project"
4. Select repository
5. Click "Deploy"
6. Done in 2 minutes! ✨

