# SocialHub PWA - GitHub Deployment Guide

This guide walks you through deploying the SocialHub PWA to GitHub and setting up continuous deployment.

## Table of Contents

1. [Initial GitHub Setup](#initial-github-setup)
2. [Repository Configuration](#repository-configuration)
3. [Environment Variables](#environment-variables)
4. [Deployment Options](#deployment-options)
5. [Troubleshooting](#troubleshooting)

---

## Initial GitHub Setup

### Step 1: Create a GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Create a new repository named `SocialHubPWA`
3. Choose **Public** (recommended for open-source) or **Private**
4. Do **NOT** initialize with README, .gitignore, or license (we have these)
5. Click **Create repository**

### Step 2: Add Remote and Push Code

In your local project directory, run:

```bash
# Initialize git if not already done
git init

# Add the remote repository
git remote add origin https://github.com/YOUR_USERNAME/SocialHubPWA.git

# Rename branch to main (if needed)
git branch -M main

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: SocialHub PWA with platform-specific FAB and OAuth"

# Push to GitHub
git push -u origin main
```

### Step 3: Verify Repository

Visit `https://github.com/YOUR_USERNAME/SocialHubPWA` to confirm all files are pushed.

---

## Repository Configuration

### Branch Protection Rules (Optional but Recommended)

1. Go to **Settings** → **Branches**
2. Add rule for `main` branch:
   - Require pull request reviews before merging
   - Require status checks to pass before merging
   - Include administrators in restrictions

### GitHub Pages (for Static Deployment)

If deploying as a static site:

1. Go to **Settings** → **Pages**
2. Select **Deploy from a branch**
3. Choose `main` branch and `/root` folder
4. Click **Save**

---

## Environment Variables

### For Development

Create a `.env.local` file (already in `.gitignore`):

```env
VITE_APP_ID=your_app_id
VITE_APP_TITLE=SocialHub
VITE_APP_LOGO=https://your-logo-url.png
VITE_OAUTH_PORTAL_URL=https://oauth.example.com
DATABASE_URL=mysql://user:password@host/database
JWT_SECRET=your-secret-key
```

### For Production/Deployment

Set environment variables in your deployment platform:

**Vercel:**
1. Go to **Settings** → **Environment Variables**
2. Add each variable with appropriate scope (Production, Preview, Development)

**GitHub Actions:**
1. Go to **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret**
3. Add each secret (use `VITE_` prefix for client-side variables)

---

## Deployment Options

### Option 1: Vercel (Recommended - Zero Config)

Vercel is optimized for Next.js/React and provides automatic deployments.

#### Setup:

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click **Add New** → **Project**
4. Select your `SocialHubPWA` repository
5. Vercel auto-detects the framework
6. Add environment variables in **Settings** → **Environment Variables**
7. Click **Deploy**

#### Automatic Deployments:

- Every push to `main` triggers a production deployment
- Pull requests get preview deployments automatically

#### Custom Domain:

1. Go to **Settings** → **Domains**
2. Add your custom domain
3. Follow DNS configuration instructions

---

### Option 2: GitHub Pages (Static Only)

For static site deployment using GitHub Actions.

#### Setup:

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: pnpm install

      - name: Build
        run: pnpm build

      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

---

### Option 3: Docker + Container Registry

For containerized deployment.

#### Create Dockerfile:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install

COPY . .

RUN pnpm build

EXPOSE 3000

CMD ["pnpm", "start"]
```

#### Build and Push:

```bash
# Build image
docker build -t socialhubpwa:latest .

# Tag for registry (e.g., Docker Hub)
docker tag socialhubpwa:latest YOUR_USERNAME/socialhubpwa:latest

# Push to registry
docker push YOUR_USERNAME/socialhubpwa:latest
```

---

### Option 4: Traditional Hosting (Netlify, AWS, etc.)

#### Netlify:

1. Connect GitHub repository to [netlify.com](https://netlify.com)
2. Set build command: `pnpm build`
3. Set publish directory: `dist`
4. Add environment variables in **Site settings** → **Build & deploy**
5. Deploy

#### AWS Amplify:

1. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify)
2. Connect GitHub repository
3. Configure build settings
4. Deploy

---

## Continuous Integration/Deployment

### GitHub Actions Workflow

Create `.github/workflows/ci.yml` for automated testing and deployment:

```yaml
name: CI/CD

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: pnpm install

      - name: Lint
        run: pnpm lint

      - name: Type check
        run: pnpm type-check

      - name: Build
        run: pnpm build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'
    steps:
      - uses: actions/checkout@v3

      - name: Deploy to Vercel
        uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

---

## Project Structure for Deployment

```
SocialHubPWA/
├── .github/
│   └── workflows/          # CI/CD pipelines
├── client/
│   ├── public/            # Static assets & PWA manifest
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── lib/           # Utilities & helpers
│   │   └── contexts/      # React contexts
│   └── index.html         # Entry point
├── server/
│   ├── db.ts              # Database queries
│   ├── routers.ts         # tRPC procedures
│   └── _core/             # Framework utilities
├── drizzle/               # Database schema & migrations
├── package.json           # Dependencies
├── pnpm-lock.yaml         # Lock file
├── README.md              # Project documentation
├── CONTRIBUTING.md        # Contribution guidelines
├── LICENSE                # MIT License
└── vite.config.ts         # Vite configuration
```

---

## Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] Database migrations run (`pnpm db:push`)
- [ ] Build succeeds locally (`pnpm build`)
- [ ] No TypeScript errors (`pnpm type-check`)
- [ ] Tests pass (if applicable)
- [ ] `.env.local` is in `.gitignore`
- [ ] Secrets are set in deployment platform
- [ ] GitHub repository is public (if intended)
- [ ] README is up-to-date
- [ ] License is appropriate

---

## Monitoring & Maintenance

### View Logs

**Vercel:**
- Dashboard → Project → **Deployments** → Click deployment → **Logs**

**GitHub Actions:**
- Repository → **Actions** → Select workflow → View logs

### Rollback

**Vercel:**
1. Go to **Deployments**
2. Find previous deployment
3. Click **Promote to Production**

**GitHub:**
```bash
# Revert to previous commit
git revert HEAD
git push origin main
```

---

## Troubleshooting

### Build Fails

1. Check logs in deployment platform
2. Verify environment variables are set
3. Run `pnpm install` and `pnpm build` locally
4. Check Node.js version matches (18+)

### Environment Variables Not Loading

- Ensure variables are prefixed with `VITE_` for client-side access
- Restart deployment after adding variables
- Check variable names match exactly

### Database Connection Issues

- Verify `DATABASE_URL` is correct
- Ensure database is accessible from deployment region
- Check firewall rules allow connections

### PWA Not Installing

- Verify `manifest.json` is served correctly
- Check service worker registration in browser console
- Ensure HTTPS is enabled (required for PWA)

---

## Additional Resources

- [Vercel Deployment Docs](https://vercel.com/docs)
- [GitHub Pages Docs](https://pages.github.com)
- [PWA Best Practices](https://web.dev/progressive-web-apps/)
- [tRPC Deployment](https://trpc.io/docs/server/deployment)
- [Drizzle ORM Docs](https://orm.drizzle.team)

---

## Support

For issues or questions:

1. Check [GitHub Issues](https://github.com/YOUR_USERNAME/SocialHubPWA/issues)
2. Review [CONTRIBUTING.md](./CONTRIBUTING.md)
3. Create a new issue with detailed information

---

**Last Updated:** October 2025
**Maintained By:** Your Name

