# DataBackup

This folder contains a backup of all website images and content files (excluding individual trek details).

## Structure

```
DataBackup/
├── images/                    # All website images
│   ├── treks/                # Trek cover images
│   ├── tours/                # Tour images
│   ├── gallery/              # Gallery photos
│   └── hero.png              # Hero section image
│
├── content/
│   └── config/               # Website content configuration
│       ├── contact.json      # Contact information
│       ├── home.json         # Home page content
│       ├── site.json         # Site metadata
│       ├── tours.json        # Tour listings
│       └── gallery.json      # Gallery image paths
│       └── (treks.json excluded - contains trek details)
│
└── information/              # Original information folder backup
    ├── assets/               # Original assets
    ├── contact.json          # Original contact info
    ├── director.json         # Director information
    ├── home.json             # Original home page
    └── images.json           # Image references
```

## What's Included

✅ **All Images** - All images with original names from:
- `assets/images/treks/`
- `assets/images/tours/`
- `assets/images/gallery/`
- Hero image
- Original information/assets/ folder

✅ **Website Content** - All configuration files:
- Contact information
- Home page text and content
- Site metadata
- Tour listings
- Gallery paths
- Director information

❌ **Excluded** - Individual trek details:
- `treks.json` (contains detailed trek information)
- Individual trek JSON files from `information/treks/` folder

## Purpose

This backup is useful for:
- Restoring website content
- Version control of images
- Migrating content to new systems
- Keeping a clean backup without detailed trek data

## Restore

To restore from backup:
1. Copy images back to `assets/images/`
2. Copy config files to `content/config/`
3. Update paths if needed

