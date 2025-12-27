# Mud House Auli - Website

A modern, dynamic website for Mud House Auli - an earthen escape in the Himalayas.

## Features

- 🎨 Modern, responsive design with smooth animations
- 📱 Fully mobile-friendly
- 🎭 Interactive elements using Framer Motion
- 🖼️ Beautiful image gallery with lightbox
- 📍 Google Maps integration
- 💬 WhatsApp integration for easy contact
- ⚡ Fast and optimized with Next.js

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

### Update Contact Information

Edit the following files to update contact details:
- `components/Navbar.tsx` - Phone number and WhatsApp link
- `components/Contact.tsx` - All contact information
- `components/Footer.tsx` - Footer contact details

Replace `XXXXXXXXXX` with your actual phone number (without +91 prefix).

### Update Images

Replace the Unsplash image URLs in:
- `components/Hero.tsx`
- `components/Story.tsx`
- `components/Experience.tsx`
- `components/Gallery.tsx`

With your own images. You can host them on a CDN or use Next.js Image optimization.

### Update Location

Update the Google Maps embed URL in `components/Location.tsx` with your exact location coordinates.

### Update Email

Replace `info@mudhouseauli.com` with your actual email address throughout the codebase.

## Build for Production

```bash
npm run build
npm start
```

## Deployment

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com/new)
3. Deploy with one click!

For detailed deployment instructions, see [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

## License

All rights reserved - Mud House Auli

