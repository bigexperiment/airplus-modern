# AirPlus Nepal - Travels & Treks Website

A modern, simplified Next.js website for AirPlus Nepal trekking and tours company.

## Features

- ✅ **Simplified Design** - Clean, minimal, and focused on content
- ✅ **Content Management** - All text content in easy-to-edit JSON files
- ✅ **Organized Assets** - Images organized by type (treks, tours, gallery)
- ✅ **Easy to Update** - Update content without touching code
- ✅ **Responsive** - Works perfectly on all devices
- ✅ **Fast** - Optimized images and lazy loading

## Structure

```
public/
├── assets/
│   └── images/
│       ├── hero.png          # Hero section image
│       ├── treks/            # Trek cover images
│       ├── tours/            # Tour images
│       └── gallery/          # Gallery photos
│
└── content/
    └── config/               # All content configuration
        ├── site.json         # Site metadata
        ├── home.json         # Home page content
        ├── contact.json      # Contact information
        ├── treks.json        # Trek listings
        ├── tours.json        # Tour listings
        └── gallery.json      # Gallery images
```

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Updating Content

### Update Text Content
Edit the JSON files in `public/content/config/`:
- `home.json` - Home page text, hero, testimonials
- `contact.json` - Contact details, office info
- `treks.json` - Trek listings with images and durations
- `tours.json` - Tour listings
- `gallery.json` - Gallery image paths

### Add a New Trek
1. Add cover image to `public/assets/images/treks/`
2. Edit `public/content/config/treks.json`
3. Add entry to the `featured` or `all` array

### Update Images
- Trek images: `public/assets/images/treks/`
- Tour images: `public/assets/images/tours/`
- Gallery images: `public/assets/images/gallery/`
- Hero image: `public/assets/images/hero.png`

## Technology Stack

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Radix UI** - Accessible components

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Home page
│   ├── layout.tsx         # Root layout
│   ├── treks/             # Treks pages
│   └── contact/           # Contact page
│
├── components/            # React components
│   ├── Navbar.tsx        # Navigation
│   ├── Footer.tsx        # Footer
│   ├── Hero.tsx          # Hero section
│   ├── TrekCard.tsx      # Trek card component
│   └── ...
│
└── lib/                   # Utilities
    └── content.ts         # Content loading helpers
```

## Content Management

All website text is stored in JSON files, making it easy for non-technical users to update:
- No code changes needed for text updates
- Version controlled with Git
- Easy to translate/localize in the future

See [STRUCTURE.md](./STRUCTURE.md) for detailed documentation.
