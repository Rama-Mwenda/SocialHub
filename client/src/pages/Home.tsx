import React, { useState } from 'react';
import { Menu, MessageCircle, Plus, Bell, User, Settings, Sliders, LogOut, ChevronRight } from 'lucide-react';
import { useAuth } from '@/_core/hooks/useAuth';
import { useTheme } from '@/contexts/ThemeContext';
import { trpc } from '@/lib/trpc';
import { FeedCard } from '@/components/FeedCard';
import { PlatformManager } from '@/components/PlatformManager';

// Mock data for demonstration
const MOCK_FEEDS = {
  linkedin: [
    {
      id: 1,
      author: 'Sarah Chen',
      authorTitle: 'Senior Product Manager at TechCorp',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      content: 'Excited to share that our team just launched a new feature that increased user engagement by 45%! The key was listening to customer feedback and iterating quickly. #ProductManagement #Innovation',
      image: 'https://picsum.photos/seed/tech1/500/300',
      likes: 234,
      comments: 18,
      timestamp: '2h ago',
    },
    {
      id: 2,
      author: 'Marcus Johnson',
      authorTitle: 'CTO at StartupXYZ',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus',
      content: 'Looking for talented engineers to join our team! We\'re building the future of AI-powered automation. Remote-first culture, competitive salary, and equity. DM me if interested! 🚀',
      likes: 567,
      comments: 89,
      timestamp: '5h ago',
    },
  ],
  youtube: [
    {
      id: 1,
      title: 'Building a Startup in 2024: Lessons Learned',
      channel: 'Tech Entrepreneurship',
      thumbnail: 'https://picsum.photos/seed/video1/500/300',
      views: '1.2M views',
      timestamp: '3 days ago',
      duration: '15:42'
    },
  ],
  instagram: [
    {
      id: 1,
      username: 'design.inspiration',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=design',
      image: 'https://picsum.photos/seed/insta1/500/500',
      likes: 2834,
      caption: 'Minimal workspace setup for maximum productivity ✨ #design #workspace',
      comments: 142,
      timestamp: '4h ago'
    },
  ],
};

const ALL_PLATFORMS = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    icon: '💼',
    color: '#0A66C2',
    description: 'Professional network',
    active: true,
  },
  {
    id: 'youtube',
    name: 'YouTube',
    icon: '📺',
    color: '#FF0000',
    description: 'Video platform',
    active: true,
  },
  {
    id: 'instagram',
    name: 'Instagram',
    icon: '📷',
    color: '#E4405F',
    description: 'Photo sharing',
    active: true,
  },
  {
    id: 'facebook',
    name: 'Facebook',
    icon: '👥',
    color: '#1877F2',
    description: 'Social network',
    active: false,
  },
  {
    id: 'twitter',
    name: 'Twitter',
    icon: '𝕏',
    color: '#000000',
    description: 'Microblogging',
    active: false,
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    icon: '🎵',
    color: '#000000',
    description: 'Short videos',
    active: false,
  },
  {
    id: 'discord',
    name: 'Discord',
    icon: '💬',
    color: '#5865F2',
    description: 'Chat communities',
    active: false,
  },
];

export default function Home() {
  const { user, loading: authLoading, isAuthenticated, logout } = useAuth();
  const { isDark, accentColor, toggleTheme } = useTheme();
  const [currentPlatform, setCurrentPlatform] = useState('linkedin');
  const [currentView, setCurrentView] = useState('home');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [platformManagerOpen, setPlatformManagerOpen] = useState(false);
  const [platforms, setPlatforms] = useState(ALL_PLATFORMS);

  const activePlatforms = platforms.filter(p => p.active);
  const activePlatform = platforms.find(p => p.id === currentPlatform);

  const handleTogglePlatform = (platformId: string) => {
    setPlatforms(platforms.map(p =>
      p.id === platformId ? { ...p, active: !p.active } : p
    ));
  };

  const renderContent = () => {
    if (currentView === 'profile') {
      return (
        <div className="p-6">
          <h2 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>Profile</h2>
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-md p-6`}>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20 rounded-full flex items-center justify-center text-3xl" style={{ backgroundColor: accentColor }}>
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{user?.name}</h3>
                <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{user?.email}</p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (currentView === 'settings') {
      return (
        <div className="p-6">
          <h2 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>Settings</h2>
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-md p-6`}>
            <button
              onClick={toggleTheme}
              className={`w-full px-4 py-3 rounded-xl font-semibold transition-colors ${
                isDark
                  ? 'bg-gray-700 text-white hover:bg-gray-600'
                  : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
              }`}
            >
              Toggle Theme
            </button>
          </div>
        </div>
      );
    }

    // Home view - show feeds
    return (
      <div className="space-y-4 p-4">
        {currentPlatform === 'linkedin' && MOCK_FEEDS.linkedin.map(post => (
          <FeedCard
            key={post.id}
            author={post.author}
            authorTitle={post.authorTitle}
            avatar={post.avatar}
            content={post.content}
            image={post.image}
            likes={post.likes}
            comments={post.comments}
            timestamp={post.timestamp}
            isDark={isDark}
          />
        ))}
        {currentPlatform === 'youtube' && (
          <div className="text-center p-8">
            <span className="text-6xl mb-4 block">📺</span>
            <h3 className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              YouTube
            </h3>
            <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>
              Feed coming soon...
            </p>
          </div>
        )}
        {currentPlatform === 'instagram' && (
          <div className="text-center p-8">
            <span className="text-6xl mb-4 block">📷</span>
            <h3 className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Instagram
            </h3>
            <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>
              Feed coming soon...
            </p>
          </div>
        )}
      </div>
    );
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-pink-500 to-blue-600">
        <div className="text-white text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-blue-600 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl w-full max-w-md p-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-2">SocialHub</h1>
            <p className="text-gray-600 dark:text-gray-400">Your unified social media experience</p>
          </div>
          <a
            href={`${import.meta.env.VITE_OAUTH_PORTAL_URL}?app_id=${import.meta.env.VITE_APP_ID}`}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity text-center block"
          >
            Login with Manus
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-950">
      <div className={`w-full max-w-md h-[800px] ${isDark ? 'bg-gray-900' : 'bg-white'} rounded-3xl shadow-2xl overflow-hidden flex flex-col`}>
        {/* Header */}
        <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} border-b ${isDark ? 'border-gray-700' : 'border-gray-200'} p-4 flex items-center justify-between`}>
          <button onClick={() => setDrawerOpen(true)} className={`p-2 rounded-lg ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}>
            <Menu className="w-6 h-6" />
          </button>
          <h1 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>SocialHub</h1>
          <button onClick={() => setPlatformManagerOpen(true)} className={`p-2 rounded-lg ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}>
            <Plus className="w-6 h-6" />
          </button>
        </div>

        {/* Platform Tabs */}
        {currentView === 'home' && activePlatforms.length > 0 && (
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} border-b ${isDark ? 'border-gray-700' : 'border-gray-200'} overflow-x-auto flex gap-2 p-2`}>
            {activePlatforms.map(platform => (
              <button
                key={platform.id}
                onClick={() => setCurrentPlatform(platform.id)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  currentPlatform === platform.id
                    ? 'text-white'
                    : isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'
                }`}
                style={currentPlatform === platform.id ? { backgroundColor: accentColor } : {}}
              >
                {platform.icon} {platform.name}
              </button>
            ))}
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {renderContent()}
        </div>

        {/* Bottom Navigation */}
        <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} border-t ${isDark ? 'border-gray-700' : 'border-gray-200'} p-4 flex gap-4`}>
          <button
            onClick={() => setCurrentView('home')}
            className={`flex-1 py-2 rounded-lg transition-colors ${
              currentView === 'home'
                ? 'text-white'
                : isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'
            }`}
            style={currentView === 'home' ? { backgroundColor: accentColor } : {}}
          >
            🏠
          </button>
          <button
            onClick={() => setCurrentView('profile')}
            className={`flex-1 py-2 rounded-lg transition-colors ${
              currentView === 'profile'
                ? 'text-white'
                : isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'
            }`}
            style={currentView === 'profile' ? { backgroundColor: accentColor } : {}}
          >
            👤
          </button>
          <button
            onClick={() => setCurrentView('settings')}
            className={`flex-1 py-2 rounded-lg transition-colors ${
              currentView === 'settings'
                ? 'text-white'
                : isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'
            }`}
            style={currentView === 'settings' ? { backgroundColor: accentColor } : {}}
          >
            ⚙️
          </button>
          <button
            onClick={logout}
            className={`flex-1 py-2 rounded-lg transition-colors text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20`}
          >
            🚪
          </button>
        </div>
      </div>

      {/* Platform Manager Modal */}
      <PlatformManager
        isOpen={platformManagerOpen}
        onClose={() => setPlatformManagerOpen(false)}
        platforms={platforms}
        onTogglePlatform={handleTogglePlatform}
        isDark={isDark}
        accentColor={accentColor}
      />
    </div>
  );
}

