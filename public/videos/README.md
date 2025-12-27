# Video Backgrounds - Setup Guide

## How to Add Video Backgrounds

### Nearby Places Section Video

1. **Add your video file** to this folder: `public/videos/`
2. **Name it**: `nearby-places-background.mp4` (or `.webm`)
3. The website will automatically use it as the background for the Nearby Places section!

### Hero Section Video (Optional)

1. **Name it**: `hero-background.mp4` (or `.webm`)
2. Will be used in the Hero section if needed

## Video Requirements

### Recommended Settings:
- **Format**: MP4 (best compatibility) or WebM (better compression)
- **Resolution**: 1920x1080 (Full HD) or higher
- **Aspect Ratio**: 16:9 (widescreen)
- **File Size**: Try to keep under 15MB for faster loading
- **Duration**: 15-60 seconds (will loop automatically)
- **Content**: 
  - Nearby Places: Scenic mountain views, hiking trails, nature scenes
  - Hero: Property exterior, beautiful landscapes

### Tips:
- **Compress your video**: Use tools like HandBrake or online compressors
- **Trim it**: Keep only the best 15-30 seconds - it will loop
- **Optimize**: Use H.264 codec for MP4
- **Mobile-friendly**: Videos automatically scale on all devices

## Supported Formats:
- `.mp4` (recommended - best browser support)
- `.webm` (good compression, modern browsers)
- `.mov` (also works)

## Current Setup:

**Nearby Places Section:**
- Uses: `nearby-places-background.mp4`
- Falls back to gradient background if video doesn't exist
- Has semi-transparent overlay for text readability

**Hero Section:**
- Uses: `hero-background.mp4` (if you want to add it later)
- Falls back to image background if video doesn't exist

## After Adding:
1. Save your video with the correct filename in this folder
2. Refresh your browser
3. The video will automatically appear as the background!

