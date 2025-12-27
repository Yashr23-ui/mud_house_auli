# How to Add Your Google Maps Location

## Option 1: Using GPS Coordinates (Easiest)

1. Go to [Google Maps](https://www.google.com/maps)
2. Search for your exact location or drag the map to find "Mud House Auli"
3. Right-click on the exact spot → Select "What's here?"
4. You'll see coordinates appear at the bottom like: `30.4567, 79.5678`
5. Copy both numbers (latitude,longitude)

**Then update the Location.tsx file:**
- Replace the iframe `src` with: 
  ```
  https://www.google.com/maps?q=YOUR_LATITUDE,YOUR_LONGITUDE&output=embed
  ```
  For example: `https://www.google.com/maps?q=30.4567,79.5678&output=embed`

---

## Option 2: Using Google Maps Embed (Recommended - Better Quality)

1. Go to [Google Maps](https://www.google.com/maps)
2. Search for your location: "Mud House Auli" or your address
3. Click the menu (three horizontal lines) → "Share or embed map"
4. Click on the "Embed a map" tab
5. Copy the entire iframe code (it starts with `<iframe src="...`)
6. Copy just the `src` URL from that iframe code
7. Replace the `src` in the Location.tsx file

---

## Option 3: Using Address/Place Name

If you have a specific address, you can use:

```
https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=Mud+House+Auli,+Auli,+Uttarakhand
```

However, this requires a Google Maps API key (free tier available).

---

## What You Need to Provide

Please provide one of the following:
- **GPS Coordinates**: Latitude and Longitude (e.g., 30.4567, 79.5678)
- **Full Google Maps Embed URL**: The complete src URL from Google Maps
- **Specific Address**: Complete address in Auli, Uttarakhand

Once you provide this, I'll update the Location component for you!

---

## Example Coordinates Format

If your coordinates are: **30.5234, 79.5656**

The embed URL would be:
```
https://www.google.com/maps?q=30.5234,79.5656&output=embed
```

