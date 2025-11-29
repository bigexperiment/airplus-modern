# AirPlus Nepal Website Structure

## Overview
The website has been reorganized for simplicity, maintainability, and easy content updates.

## Folder Structure

```
public/
├── assets/
│   └── images/
│       ├── hero.png           # Hero section image
│       ├── treks/             # Trek cover images
│       ├── tours/             # Tour cover images
│       └── gallery/           # Gallery images
│
└── content/
    └── config/                # All content configuration files
        ├── site.json          # Site metadata (name, tagline, description)
        ├── home.json          # Home page content
        ├── contact.json       # Contact information
        ├── treks.json         # Trek listings
        ├── tours.json         # Tour listings
        └── gallery.json       # Gallery image paths
```

## Content Management

All website text content is stored in JSON files in `public/content/config/`. This makes it easy to:
- Update content without touching code
- Localize in the future
- Collaborate with non-technical team members

### Content Files

1. **site.json** - Site-wide configuration
   - Company name
   - Tagline
   - Meta description
   - Keywords

2. **home.json** - Home page content
   - Hero section
   - Statistics
   - Activities
   - Section titles and descriptions
   - Testimonials
   - Why choose us features

3. **contact.json** - Contact information
   - Office details
   - Company registration info
   - Why us points

4. **treks.json** - Trek listings
   - Featured treks with images, durations, regions
   - Easy to add/remove treks

5. **tours.json** - Tour listings
   - Featured tours with images and durations

6. **gallery.json** - Gallery image paths
   - List of all gallery images

## Code Structure

```
src/
├── app/
│   ├── layout.tsx            # Root layout with metadata
│   ├── page.tsx              # Home page
│   ├── treks/
│   │   └── page.tsx          # All treks listing
│   └── contact/
│       └── page.tsx          # Contact page
│
├── components/
│   ├── Navbar.tsx            # Navigation bar
│   ├── Footer.tsx            # Footer
│   ├── Hero.tsx              # Hero section
│   ├── TrekCard.tsx          # Trek card component
│   ├── MasonryGallery.tsx    # Image gallery
│   ├── FAQ.tsx               # FAQ component
│   ├── PlanForm.tsx          # Trip planning form
│   └── WhatsAppFab.tsx       # WhatsApp floating button
│
└── lib/
    └── content.ts            # Content loading utilities
```

## How to Update Content

### Update Home Page Text
Edit `public/content/config/home.json`

### Add a New Trek
1. Add image to `public/assets/images/treks/`
2. Edit `public/content/config/treks.json`
3. Add entry to the `featured` array

### Update Contact Info
Edit `public/content/config/contact.json`

### Add Gallery Images
1. Add images to `public/assets/images/gallery/`
2. Update `public/content/config/gallery.json`

## Design Philosophy

- **Simplified**: Clean, minimal design without clutter
- **Maintainable**: Content separated from code
- **Scalable**: Easy to add new treks, tours, pages
- **Fast**: Optimized images and lazy loading
- **Responsive**: Works on all devices

## Asset Organization

All images are organized by type:
- `assets/images/treks/` - Trek cover images
- `assets/images/tours/` - Tour images  
- `assets/images/gallery/` - Gallery photos
- `assets/images/hero.png` - Main hero image

This makes it easy to find and manage images.

