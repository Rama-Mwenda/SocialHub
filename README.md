# SocialHub PWA

A modern Progressive Web Application for managing all your social media feeds in one unified interface. Connect to LinkedIn, YouTube, Instagram, Facebook, Twitter, TikTok, and Discord—all from a single, beautiful dashboard.

## Features

### 🎯 Core Features
- **Unified Feed**: View posts from multiple social platforms in one place
- **Platform Management**: Enable/disable platforms with a simple toggle
- **Dark/Light Theme**: Customizable theme with persistent preferences
- **Accent Colors**: Personalize your experience with custom accent colors
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

### 📱 PWA Features
- **Offline Support**: Browse cached content when offline
- **Installable**: Install as a native app on your device
- **Fast Loading**: Service worker caching for instant load times
- **Push Notifications**: Get notified about important updates (coming soon)
- **App Shortcuts**: Quick access to key features from your home screen

### 🔐 Authentication & Privacy
- **Secure OAuth**: Manus OAuth integration for safe authentication
- **User Sessions**: Persistent login with secure cookie handling
- **Role-Based Access**: Admin and user role support
- **Data Privacy**: All user data is encrypted and secure

### 💬 Social Features
- **Messages**: View messages from all platforms in one inbox
- **Notifications**: Unified notification center across all platforms
- **User Profile**: Manage your profile and connected accounts
- **Settings**: Customize app behavior and preferences

## Tech Stack

### Frontend
- **React 19**: Modern UI library with hooks and concurrent rendering
- **TypeScript**: Type-safe development
- **Tailwind CSS 4**: Utility-first CSS framework
- **Vite**: Lightning-fast build tool
- **shadcn/ui**: High-quality React components
- **Lucide Icons**: Beautiful, consistent icons
- **wouter**: Lightweight routing library

### Backend
- **Express 4**: Fast, minimalist web framework
- **tRPC 11**: End-to-end type-safe APIs
- **Drizzle ORM**: Type-safe database access
- **MySQL/TiDB**: Reliable database
- **Manus OAuth**: Secure authentication

### Infrastructure
- **Service Workers**: Offline support and caching
- **Web App Manifest**: PWA installation
- **Vite**: Modern bundling and development

## Getting Started

### Prerequisites
- Node.js 18+ and pnpm
- MySQL or TiDB database
- Manus OAuth credentials

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/SocialHubPWA.git
   cd SocialHubPWA
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Update the following variables:
   - `DATABASE_URL`: Your MySQL/TiDB connection string
   - `JWT_SECRET`: Secret key for session signing
   - `VITE_APP_ID`: Your Manus OAuth app ID
   - `OAUTH_SERVER_URL`: Manus OAuth server URL
   - `VITE_OAUTH_PORTAL_URL`: Manus login portal URL

4. **Set up the database**
   ```bash
   pnpm db:push
   ```

5. **Start the development server**
   ```bash
   pnpm dev
   ```

   The app will be available at `http://localhost:5173`

## Project Structure

```
SocialHubPWA/
├── client/
│   ├── public/
│   │   ├── service-worker.js      # PWA service worker
│   │   └── manifest.json          # PWA manifest
│   ├── src/
│   │   ├── components/            # Reusable React components
│   │   │   ├── FeedCard.tsx
│   │   │   ├── PlatformManager.tsx
│   │   │   └── InstallPrompt.tsx
│   │   ├── contexts/              # React contexts
│   │   │   └── ThemeContext.tsx
│   │   ├── hooks/                 # Custom React hooks
│   │   │   └── useServiceWorker.ts
│   │   ├── pages/                 # Page components
│   │   │   └── Home.tsx
│   │   ├── lib/                   # Utilities
│   │   │   └── trpc.ts
│   │   ├── App.tsx                # Root component
│   │   ├── main.tsx               # Entry point
│   │   └── index.css              # Global styles
│   └── vite.config.ts
├── server/
│   ├── db.ts                      # Database queries
│   ├── routers.ts                 # tRPC routers
│   └── _core/                     # Framework internals
├── drizzle/
│   ├── schema.ts                  # Database schema
│   └── migrations/                # Database migrations
├── shared/                        # Shared types and constants
├── package.json
├── tsconfig.json
└── README.md
```

## Database Schema

### Users Table
- `id`: User ID (primary key)
- `name`: User's full name
- `email`: User's email address
- `loginMethod`: OAuth provider
- `role`: User role (user/admin)
- `accentColor`: User's preferred accent color
- `isDarkMode`: Dark mode preference
- `createdAt`: Account creation timestamp
- `lastSignedIn`: Last login timestamp

### User Platforms Table
- `id`: Record ID (primary key)
- `userId`: Reference to user
- `platformId`: Social platform ID
- `isActive`: Whether platform is enabled
- `accessToken`: OAuth token for platform (optional)

### Feed Items Table
- `id`: Feed item ID (primary key)
- `userId`: Owner of the feed
- `platformId`: Source platform
- `externalId`: ID from the actual platform
- `type`: Content type (post, video, image, etc.)
- `authorName`: Content creator
- `content`: Post text/description
- `imageUrl`: Associated image
- `likes`, `comments`, `shares`: Engagement metrics
- `timestamp`: Relative time (e.g., "2h ago")

### Notifications & Messages Tables
Similar structure for notifications and direct messages across platforms.

## Development Workflow

### Adding a New Feature

1. **Update the database schema** (`drizzle/schema.ts`)
   ```typescript
   export const newTable = mysqlTable("newTable", {
     id: varchar("id", { length: 64 }).primaryKey(),
     // ... columns
   });
   ```

2. **Push the migration**
   ```bash
   pnpm db:push
   ```

3. **Add database queries** (`server/db.ts`)
   ```typescript
   export async function getNewData(userId: string) {
     const db = await getDb();
     return db.select().from(newTable).where(eq(newTable.userId, userId));
   }
   ```

4. **Create tRPC procedures** (`server/routers.ts`)
   ```typescript
   feature: router({
     list: protectedProcedure.query(({ ctx }) =>
       getNewData(ctx.user.id)
     ),
   }),
   ```

5. **Build the UI** (`client/src/pages/`)
   ```typescript
   const { data } = trpc.feature.list.useQuery();
   ```

## PWA Features

### Service Worker
The service worker provides:
- **Offline Support**: Cached content is served when offline
- **Network-First Strategy**: For API calls, try network first, fallback to cache
- **Cache-First Strategy**: For static assets
- **Automatic Updates**: Checks for updates periodically

### Installation
Users can install SocialHub as a native app:
- **Web**: Click "Install" when prompted
- **iOS**: Use "Add to Home Screen" in Safari
- **Android**: Use "Install app" in Chrome

### Manifest
The `manifest.json` file defines:
- App name and description
- Icons for different sizes
- Theme colors
- App shortcuts
- Share target capabilities

## API Routes

### Authentication
- `POST /api/oauth/callback` - OAuth callback handler
- `GET /api/trpc/auth.me` - Get current user
- `POST /api/trpc/auth.logout` - Logout

### Platforms
- `GET /api/trpc/platforms.list` - List all platforms
- `GET /api/trpc/platforms.getUserPlatforms` - Get user's platforms
- `POST /api/trpc/platforms.toggle` - Toggle platform

### Feeds
- `GET /api/trpc/feeds.list` - Get feed items

### Notifications & Messages
- `GET /api/trpc/notifications.list` - Get notifications
- `POST /api/trpc/notifications.markAsRead` - Mark as read
- `GET /api/trpc/messages.list` - Get messages
- `POST /api/trpc/messages.markAsRead` - Mark as read

## Performance Optimizations

- **Code Splitting**: Lazy load routes and components
- **Image Optimization**: Responsive images with proper sizing
- **Caching**: Service worker caches static assets
- **Compression**: Gzip compression for API responses
- **Tree Shaking**: Remove unused code during build
- **Minification**: Minify CSS and JavaScript

## Security

- **HTTPS Only**: All connections are encrypted
- **CSRF Protection**: Tokens for state-changing operations
- **XSS Prevention**: React's built-in XSS protection
- **SQL Injection Prevention**: Drizzle ORM parameterized queries
- **Secure Cookies**: HttpOnly, Secure, SameSite flags
- **Rate Limiting**: Coming soon

## Testing

### Unit Tests
```bash
pnpm test
```

### Integration Tests
```bash
pnpm test:integration
```

### E2E Tests
```bash
pnpm test:e2e
```

## Deployment

### GitHub Pages (Static)
1. Build the project: `pnpm build`
2. Push to `gh-pages` branch
3. Enable GitHub Pages in repository settings

### Vercel
1. Connect your GitHub repository
2. Set environment variables
3. Deploy automatically on push

### Docker
```bash
docker build -t socialhub .
docker run -p 3000:3000 socialhub
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style
- Use TypeScript for type safety
- Follow ESLint rules
- Format code with Prettier
- Write meaningful commit messages

## Troubleshooting

### Service Worker Not Registering
- Check browser console for errors
- Ensure HTTPS (or localhost)
- Clear browser cache and try again

### Database Connection Issues
- Verify `DATABASE_URL` is correct
- Check database is running
- Ensure credentials are valid

### OAuth Not Working
- Verify OAuth credentials in `.env`
- Check redirect URI matches configuration
- Clear cookies and try again

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check existing issues for solutions
- Review the documentation

## Roadmap

- [ ] Real API integration with social platforms
- [ ] Push notifications
- [ ] Post scheduling
- [ ] Analytics dashboard
- [ ] Multi-account support
- [ ] Advanced filtering and search
- [ ] Dark mode improvements
- [ ] Accessibility enhancements
- [ ] Mobile app (React Native)
- [ ] Desktop app (Electron)

## Credits

Built with:
- [React](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [tRPC](https://trpc.io)
- [Drizzle ORM](https://orm.drizzle.team)
- [Vite](https://vitejs.dev)

---

**SocialHub PWA** - Your unified social media experience

