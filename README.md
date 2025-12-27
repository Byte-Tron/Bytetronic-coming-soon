# ByteTronic Tech Inc. - Coming Soon Page

A modern, futuristic coming soon page built with Next.js featuring a countdown timer, canvas particle effects, and responsive design.

## Features

- ⏱️ Countdown timer to February 1st, 2026
- ✨ Custom canvas particle effects with cursor interaction
- 📱 Fully responsive design for all screen sizes
- 🎨 Custom fonts (DaVinci & Parisian)
- 🔗 Social media links
- 📊 Animated progress bar
- 🎯 Dual QR code section
- ♿ Accessibility features (prefers-reduced-motion support)

## Tech Stack

- **Framework**: Next.js 14
- **Language**: JavaScript (React)
- **Styling**: CSS with custom animations
- **Fonts**: Custom WOFF2 fonts (DaVinci, Parisian)
- **Deployment**: Static export ready

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
.
├── app/
│   ├── layout.js          # Root layout with metadata
│   ├── page.js            # Main page component
│   └── globals.css        # Global styles and animations
├── components/
│   ├── Countdown.js       # Flip-clock countdown timer
│   ├── ProgressBar.js     # OS-level progress indicator
│   ├── SocialLinks.js     # Social media icon links
│   ├── CanvasParticles.js # Custom particle background
│   └── DualQRSection.js   # QR code display section
├── Fonts/
│   ├── DAVINCI (1).woff2  # Heading font
│   └── PARISIAN.woff2     # Paragraph font
└── public/
    └── Images/
        ├── Qr Code.svg
        └── Maximus Qr Code.svg
```

## Deployment

This Next.js application is optimized for static export and can be deployed to:

- **Vercel** (Recommended)
- **Netlify**
- **GitHub Pages**
- **AWS S3 + CloudFront**
- Any static hosting service

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Static Export

To generate a static export:

```bash
npm run build
```

The output will be in the `.next` folder.

## Customization

### Update Launch Date

Edit `app/page.js`:
```javascript
const targetDate = new Date('2026-02-01T00:00:00');
```

### Modify Colors

Edit `app/globals.css` to change the color scheme.

### Update Social Links

Edit `components/SocialLinks.js` to add/remove social media platforms.

## Performance

- ✅ No ESLint warnings or errors
- ✅ Optimized images with Next.js Image component
- ✅ Canvas DPR capped at 2 for performance
- ✅ Reduced motion support
- ✅ Touch-friendly interactions on mobile

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

All rights reserved - ByteTronic Tech Inc.
