# 🌟 Rashifal - Daily Horoscope Website

A beautiful, cosmic-themed Nepali horoscope website featuring all 12 zodiac signs with daily rashifal predictions.

![Rashifal Website](https://img.shields.io/badge/Status-Live-success)
![Made with React](https://img.shields.io/badge/Made%20with-React-61DAFB?logo=react)
![Styled with Tailwind](https://img.shields.io/badge/Styled%20with-Tailwind-38B2AC?logo=tailwind-css)

## ✨ Features

- 🎨 **Beautiful Cosmic Design**: Glassmorphism effects, gradient backgrounds, and animated starfield
- 📱 **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- 🌙 **Dark/Light Theme**: Smooth theme switching with persistent preferences
- ⚡ **Fast Loading**: Optimized images and lazy loading
- 🎭 **Smooth Animations**: Staggered fade-in effects and hover interactions
- 📤 **Share Functionality**: Share your daily horoscope with friends
- 🇳🇵 **Nepali Language**: Beautiful Devanagari typography for authentic experience

## 🚀 Tech Stack

### Frontend
- **React 18** - Modern UI library
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn/UI** - High-quality React components
- **TanStack Query** - Powerful data fetching
- **Framer Motion** - Smooth animations
- **Lucide React** - Beautiful icons

### Backend
- **Express.js** - Web framework (development)
- **Vercel Serverless Functions** - Production API
- **Axios** - HTTP client

## 📦 Installation

```bash
# Clone the repository
git clone <your-repo-url>

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## 🌐 Deployment

### Deploy to Vercel

See [VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md) for detailed deployment instructions.

Quick deploy:
```bash
npm install -g vercel
vercel
```

## 🎯 Usage

1. **Select Your Zodiac Sign**: Choose from 12 Nepali zodiac signs
2. **Read Your Horoscope**: View your daily rashifal with beautiful presentation
3. **Share**: Use the share button to send horoscopes to friends
4. **Toggle Theme**: Switch between light and dark modes

## 🛠️ Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Type checking
npm run check
```

## 📁 Project Structure

```
rashifal-website/
├── client/              # Frontend React application
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Page components
│   │   └── lib/         # Utilities and helpers
│   └── index.html
├── server/              # Backend Express server (dev)
│   ├── routes.ts        # API routes
│   └── index.ts         # Server entry point
├── api/                 # Vercel serverless functions
│   └── rashifal.js      # API endpoint for production
├── shared/              # Shared types and schemas
└── vercel.json          # Vercel configuration
```

## 🎨 Design Features

- **Cosmic Gradient Backgrounds**: Dynamic gradients that adapt to theme
- **Glassmorphism Cards**: Semi-transparent cards with backdrop blur
- **Animated Starfield**: Canvas-based particle animation
- **Responsive Grid**: 2/3/4 column layouts based on screen size
- **Smooth Transitions**: 300-500ms animations throughout
- **Custom Typography**: Noto Sans Devanagari for Nepali text

## 🔧 Configuration

### API Endpoint

The app fetches horoscope data from:
```
https://horoscope-zeta.vercel.app/rashifal
```

### Zodiac Images

All zodiac sign images are hosted on imgbb and loaded dynamically.

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 👨‍💻 Developer

**Developed with ✨ by Kshitiz**

---

If you find this project useful, please give it a ⭐ on GitHub!
