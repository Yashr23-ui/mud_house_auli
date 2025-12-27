# How to Add Photos to Gallery - Simple Guide

## Step-by-Step Instructions

### Step 1: Add Your Photos
1. Go to the `public/images/gallery/` folder
2. Drag and drop your image files into this folder
3. Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`

### Step 2: Name Your Photos
Name your photos following this pattern:
- `gallery-1.jpg`
- `gallery-2.jpg`
- `gallery-3.jpg`
- `gallery-4.jpg`
- etc.

**Important**: Use the exact naming pattern `gallery-X.jpg` (where X is a number)

### Step 3: Update the Gallery Component
1. Open: `components/Gallery.tsx`
2. Find the `galleryImages` array (around line 21-43)
3. Update it to include your photo filenames

**Current example:**
```typescript
const galleryImages = [
  { filename: 'gallery-1.jpg', alt: 'Mountain view from Mud House Auli' },
  { filename: 'gallery-2.jpg', alt: 'Cozy interior with fireplace' },
  { filename: 'gallery-3.jpg', alt: 'Mountain landscape' },
  // Add more here...
]
```

**To add more photos, just add more lines:**
```typescript
const galleryImages = [
  { filename: 'gallery-1.jpg', alt: 'Mountain view from Mud House Auli' },
  { filename: 'gallery-2.jpg', alt: 'Cozy interior with fireplace' },
  { filename: 'gallery-3.jpg', alt: 'Mountain landscape' },
  { filename: 'gallery-4.jpg', alt: 'Your photo description here' },
  { filename: 'gallery-5.jpg', alt: 'Another photo description' },
  { filename: 'gallery-6.jpg', alt: 'One more description' },
  // Keep adding as many as you want!
]
```

### Step 4: Update Descriptions
- Change the `alt` text to describe each photo
- This helps with SEO and accessibility
- Be descriptive: "Sunset view from the property" is better than "Photo 1"

## Quick Example

**Let's say you have 8 photos:**

1. Save them as:
   - `gallery-1.jpg` → Photo of property exterior
   - `gallery-2.jpg` → Photo of interior
   - `gallery-3.jpg` → Photo of mountain view
   - `gallery-4.jpg` → Photo of kitchen
   - `gallery-5.jpg` → Photo of bedroom
   - `gallery-6.jpg` → Photo of sunset
   - `gallery-7.jpg` → Photo of trekking
   - `gallery-8.jpg` → Photo of skiing

2. Update the array in `Gallery.tsx`:
```typescript
const galleryImages = [
  { filename: 'gallery-1.jpg', alt: 'Property exterior with mountain backdrop' },
  { filename: 'gallery-2.jpg', alt: 'Warm and cozy interior living space' },
  { filename: 'gallery-3.jpg', alt: 'Breathtaking mountain view from balcony' },
  { filename: 'gallery-4.jpg', alt: 'Fully equipped kitchen' },
  { filename: 'gallery-5.jpg', alt: 'Comfortable bedroom with mountain views' },
  { filename: 'gallery-6.jpg', alt: 'Stunning sunset over the Himalayas' },
  { filename: 'gallery-7.jpg', alt: 'Guided trekking adventure' },
  { filename: 'gallery-8.jpg', alt: 'Skiing at Auli slopes' },
]
```

3. Refresh your browser - your photos will appear in the auto-sliding gallery!

## Tips

- **File Size**: Keep images under 2MB each for faster loading
- **Quality**: Use high-quality photos (1920px width recommended)
- **Format**: JPG is best for photos, PNG for graphics with transparency
- **Order**: Arrange them in the order you want them to appear in the carousel
- **Descriptions**: Write clear, descriptive alt text for each image

## Need to Remove a Photo?

1. Delete the line from the `galleryImages` array
2. (Optional) Delete the image file from the folder

## Need to Change the Order?

Just rearrange the lines in the `galleryImages` array - the gallery will display them in that order!

