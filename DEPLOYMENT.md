# Portfolio Website - Deployment Guide

This is a premium, interactive portfolio website built with Next.js 16, React 19, Three.js for 3D animations, and Framer Motion for smooth interactions.

## Features

✨ **Interactive 3D Background** - Animated Three.js sphere with dynamic lighting
🎨 **Premium Dark Theme** - Modern color palette with purple/blue gradients  
⚡ **Smooth Animations** - Framer Motion-powered scroll and hover effects
📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile
📊 **Dynamic Content** - All content loaded from JSON data file
🚀 **Production Ready** - Optimized for Vercel deployment

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main portfolio page
│   └── globals.css         # Global styles and theme
├── components/
│   ├── 3d-background.tsx   # Three.js background component
│   ├── navigation.tsx      # Header navigation
│   ├── footer.tsx          # Footer component
│   └── sections/
│       ├── hero.tsx        # Hero/landing section
│       ├── about.tsx       # About section
│       ├── experience.tsx  # Professional experience
│       ├── skills.tsx      # Skills showcase
│       ├── projects.tsx    # Featured projects
│       └── contact.tsx     # Contact form section
├── lib/
│   └── portfolio-data.ts   # Data loading and transformation
└── public/
    └── portfolio-data.json # Your portfolio data
```

## Data Format

The `public/portfolio-data.json` file contains all your portfolio information:

```json
{
  "personal": {
    "name": "Your Name",
    "email": "your.email@example.com",
    "phone": "+1234567890",
    "title": "Your Title",
    "summary": "Your bio/summary"
  },
  "skills": {
    "category1": ["skill1", "skill2"],
    "category2": ["skill3", "skill4"]
  },
  "experience": [
    {
      "title": "Job Title",
      "company": "Company Name",
      "period": "Start - End",
      "responsibilities": ["responsibility1", "responsibility2"]
    }
  ],
  "projects": {
    "fullStack": [
      {
        "name": "Project Name",
        "url": "https://project-url.com",
        "tags": ["React", "Node.js"],
        "description": "Project description"
      }
    ],
    "mobile": [
      {
        "name": "App Name",
        "playStore": "https://play.google.com/...",
        "appStore": "https://apps.apple.com/...",
        "tags": ["Flutter"],
        "description": "App description"
      }
    ]
  },
  "education": [
    {
      "degree": "Degree Name",
      "institution": "School/University",
      "period": "2020 - 2024"
    }
  ]
}
```

## Local Development

### Prerequisites
- Node.js 18+ and pnpm (or npm/yarn)

### Setup
```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Open browser to http://localhost:3000
```

### Customization

#### Theme Colors
Edit `app/globals.css` to change the color scheme:
- `--background`: Dark background (default: very dark slate)
- `--primary`: Main accent color (default: purple/blue)
- `--accent`: Secondary accent (default: purple)
- All OKLCh color values - customize hue, saturation, lightness

#### Fonts
Default fonts are Geist and Geist Mono from Google Fonts. Update in `app/layout.tsx` to use different fonts.

#### 3D Background
The animated 3D sphere in `components/3d-background.tsx` can be customized:
- Sphere size, color, emissive intensity
- Light positions and colors
- Rotation speeds and animation effects

## Deployment to Vercel

### Option 1: Using Vercel CLI

```bash
# Install Vercel CLI (if not already installed)
npm i -g vercel

# Deploy
vercel
```

### Option 2: GitHub Integration

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your repository
5. Click "Deploy"

Vercel will automatically detect Next.js and configure the build settings.

### Option 3: Using v0 UI

1. In the v0 interface, click the "Publish" button
2. Follow the prompts to connect your Vercel account
3. Choose your deployment settings

## Environment Variables

This project doesn't require any environment variables for basic functionality. All data is loaded from the public JSON file.

## Performance Optimization

- ✅ Next.js Turbopack for fast builds
- ✅ Image optimization built-in
- ✅ CSS and JavaScript minification
- ✅ Three.js optimized with antialias enabled
- ✅ Framer Motion GPU-accelerated animations
- ✅ Lazy loading for heavy components

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## WebGL Requirements

The 3D background requires WebGL support. It gracefully degrades on older browsers that don't support WebGL.

## Troubleshooting

### 3D Background Not Showing
- Check browser WebGL support at https://webglreport.com/
- Check browser console for errors (F12 → Console)
- Ensure Turbopack/Next.js compiled successfully

### Build Errors
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && pnpm install`
- Check Node.js version: `node --version` (should be 18+)

### Data Not Loading
- Verify `public/portfolio-data.json` exists
- Check browser console Network tab for fetch errors
- Ensure JSON is valid using https://jsonlint.com/

## Production Checklist

- [ ] Update `portfolio-data.json` with your information
- [ ] Test all navigation links and scroll behavior
- [ ] Test contact form on production
- [ ] Check mobile responsiveness
- [ ] Verify 3D background renders smoothly
- [ ] Test on multiple browsers
- [ ] Add your domain name in Vercel project settings
- [ ] Set up SSL certificate (automatic on Vercel)
- [ ] Configure custom domain (optional)

## License

This portfolio website is ready for personal and professional use. Customize and deploy freely!

## Support

For issues or questions:
1. Check the browser console (F12 → Console)
2. Review the file structure and component props
3. Verify your JSON data format matches the schema
4. Check Vercel deployment logs for build errors

---

Built with ❤️ using Next.js, React, Three.js, and Framer Motion
