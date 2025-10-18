# SocialHub PWA - Quick Start Guide

Get SocialHub PWA running in 5 minutes.

## Prerequisites

- Node.js 18+ ([download](https://nodejs.org))
- pnpm 8+ (`npm install -g pnpm`)
- Git

## Local Development

### 1. Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/SocialHubPWA.git
cd SocialHubPWA
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Setup Environment

Create `.env.local`:

```env
VITE_APP_ID=demo
VITE_APP_TITLE=SocialHub
VITE_APP_LOGO=🌐
VITE_OAUTH_PORTAL_URL=https://oauth.example.com
DATABASE_URL=mysql://localhost/socialhub
JWT_SECRET=your-secret-key
```

### 4. Run Development Server

```bash
pnpm dev
```

Visit `http://localhost:5173` in your browser.

## Quick Deploy to Vercel

### 1. Push to GitHub

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 2. Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Follow the prompts to connect your GitHub repository.

### 3. Add Environment Variables

In Vercel dashboard:
1. Go to **Settings** → **Environment Variables**
2. Add all variables from `.env.local`
3. Redeploy

**Done!** Your app is live at `https://socialhubpwa.vercel.app`

## Features

✅ **Unified Social Feed** - LinkedIn, YouTube, Instagram, Facebook, Twitter, TikTok
✅ **Platform-Specific Creation** - Native options for each platform
✅ **Dark/Light Theme** - Customizable accent colors
✅ **PWA Support** - Installable on mobile & desktop
✅ **Responsive Design** - Works on all devices
✅ **Type-Safe APIs** - Full TypeScript support
✅ **Database Ready** - MySQL with Drizzle ORM

## Project Structure

```
client/          → React frontend
server/          → Express backend with tRPC
drizzle/         → Database schema
public/          → Static assets & PWA manifest
```

## Key Commands

```bash
pnpm dev          # Start dev server
pnpm build        # Build for production
pnpm preview      # Preview production build
pnpm db:push      # Push database migrations
pnpm lint         # Run linter
pnpm type-check   # Check TypeScript
```

## Customization

### Change App Title & Logo

Edit `.env.local`:

```env
VITE_APP_TITLE=My Social Hub
VITE_APP_LOGO=https://your-logo-url.png
```

### Add New Platform

1. Edit `client/src/pages/Home.tsx`
2. Add to `ALL_PLATFORMS` array
3. Add mock data to `MOCK_FEEDS`
4. Add options to `PLATFORM_OPTIONS` in `client/src/lib/platformOptions.ts`

### Customize Colors

Edit `client/src/index.css` CSS variables:

```css
:root {
  --primary: #7c3aed;
  --accent: #ec4899;
}
```

## Troubleshooting

**Port 3000 already in use?**
```bash
pnpm dev -- --port 3001
```

**Dependencies not installing?**
```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

**TypeScript errors?**
```bash
pnpm type-check
```

## Next Steps

1. [Read Full Deployment Guide](./GITHUB_DEPLOYMENT.md)
2. [Review Contributing Guidelines](./CONTRIBUTING.md)
3. [Check Project README](./README.md)

## Support

- 📖 [Documentation](./README.md)
- 🐛 [Report Issues](https://github.com/YOUR_USERNAME/SocialHubPWA/issues)
- 💬 [Discussions](https://github.com/YOUR_USERNAME/SocialHubPWA/discussions)

---

**Happy coding!** 🚀

