import React, { useState } from 'react';
import { Menu, Plus, X } from 'lucide-react';
import { useAuth } from '@/_core/hooks/useAuth';
import { useTheme } from '@/contexts/ThemeContext';
import { FeedCard } from '@/components/FeedCard';
import { PlatformManager } from '@/components/PlatformManager';
import { SideDrawer } from '@/components/SideDrawer';
import { LoginScreen } from '@/components/LoginScreen';
import { AccentColorPicker } from '@/components/AccentColorPicker';

// Mock data for all platforms - 6 posts each
const MOCK_FEEDS = {
  linkedin: [
    {
      id: 1,
      author: 'Sarah Chen',
      authorTitle: 'Senior Product Manager at TechCorp',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      content: 'Excited to share that our team just launched a new feature that increased user engagement by 45%! The key was listening to customer feedback and iterating quickly. #ProductManagement #Innovation',
      image: 'https://picsum.photos/500/300?random=1',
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
      image: 'https://picsum.photos/500/300?random=2',
      likes: 567,
      comments: 89,
      timestamp: '5h ago',
    },
    {
      id: 3,
      author: 'Dr. Emily Rodriguez',
      authorTitle: 'Data Scientist | AI Researcher',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
      content: 'Just published a new paper on transformer architectures! Check it out and let me know your thoughts. Always happy to discuss the latest in ML research.',
      image: 'https://picsum.photos/500/300?random=3',
      likes: 892,
      comments: 124,
      timestamp: '1d ago',
    },
    {
      id: 4,
      author: 'Alex Thompson',
      authorTitle: 'UX Designer at DesignCo',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
      content: 'Design is not just what it looks like. Design is how it works. Sharing some insights from our recent redesign project. #UXDesign #UserExperience',
      image: 'https://picsum.photos/500/300?random=4',
      likes: 445,
      comments: 56,
      timestamp: '2d ago',
    },
    {
      id: 5,
      author: 'Jennifer Lee',
      authorTitle: 'Marketing Director | Growth Expert',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jennifer',
      content: 'Our latest marketing campaign achieved 3x ROI! Key takeaways: Know your audience, test everything, and iterate fast. Happy to share more details in the comments. #MarketingStrategy',
      image: 'https://picsum.photos/500/300?random=5',
      likes: 678,
      comments: 92,
      timestamp: '3d ago',
    },
    {
      id: 6,
      author: 'David Park',
      authorTitle: 'Software Engineer | Open Source Contributor',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
      content: 'Just released v2.0 of our open source library! Huge thanks to all contributors. Check it out on GitHub and let me know what you think! 🎉 #OpenSource #JavaScript',
      image: 'https://picsum.photos/500/300?random=6',
      likes: 1203,
      comments: 156,
      timestamp: '4d ago',
    },
  ],
  youtube: [
    {
      id: 1,
      title: 'Building a Startup in 2024: Lessons Learned',
      channel: 'Tech Entrepreneurship',
      thumbnail: 'https://picsum.photos/500/300?random=7',
      views: '1.2M views',
      timestamp: '3 days ago',
      duration: '15:42'
    },
    {
      id: 2,
      title: 'The Future of AI and Machine Learning',
      channel: 'TechVision',
      thumbnail: 'https://picsum.photos/500/300?random=8',
      views: '890K views',
      timestamp: '1 week ago',
      duration: '22:15'
    },
    {
      id: 3,
      title: 'Product Management Masterclass',
      channel: 'PM School',
      thumbnail: 'https://picsum.photos/500/300?random=9',
      views: '456K views',
      timestamp: '2 weeks ago',
      duration: '18:30'
    },
    {
      id: 4,
      title: 'Web Development Tutorial 2024',
      channel: 'Code Academy',
      thumbnail: 'https://picsum.photos/500/300?random=10',
      views: '2.1M views',
      timestamp: '3 weeks ago',
      duration: '45:20'
    },
    {
      id: 5,
      title: 'Design Principles Every Developer Should Know',
      channel: 'Design & Dev',
      thumbnail: 'https://picsum.photos/500/300?random=11',
      views: '654K views',
      timestamp: '1 month ago',
      duration: '12:35'
    },
    {
      id: 6,
      title: 'Building Scalable Applications',
      channel: 'System Design',
      thumbnail: 'https://picsum.photos/500/300?random=12',
      views: '1.8M views',
      timestamp: '1 month ago',
      duration: '38:50'
    },
  ],
  instagram: [
    {
      id: 1,
      username: 'design.inspiration',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=design',
      image: 'https://picsum.photos/500/500?random=13',
      likes: 2834,
      caption: 'Minimal workspace setup for maximum productivity ✨ #design #workspace',
      comments: 142,
      timestamp: '4h ago'
    },
    {
      id: 2,
      username: 'travel_diaries',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=travel',
      image: 'https://picsum.photos/500/500?random=14',
      likes: 5234,
      caption: 'Golden hour in the mountains 🏔️ #travel #nature',
      comments: 234,
      timestamp: '8h ago'
    },
    {
      id: 3,
      username: 'foodie_adventures',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=foodie',
      image: 'https://picsum.photos/500/500?random=15',
      likes: 3421,
      caption: 'Homemade pasta night 🍝 Recipe in bio!',
      comments: 187,
      timestamp: '12h ago'
    },
    {
      id: 4,
      username: 'fitness_life',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=fitness',
      image: 'https://picsum.photos/500/500?random=16',
      likes: 4521,
      caption: 'Early morning workout hits different 💪 #fitness #motivation',
      comments: 298,
      timestamp: '1d ago'
    },
    {
      id: 5,
      username: 'art_gallery',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=art',
      image: 'https://picsum.photos/500/500?random=17',
      likes: 6789,
      caption: 'New exhibition opening this weekend! 🎨 #art #contemporary',
      comments: 456,
      timestamp: '2d ago'
    },
    {
      id: 6,
      username: 'tech_reviews',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tech',
      image: 'https://picsum.photos/500/500?random=18',
      likes: 3987,
      caption: 'Latest gadget unboxing! Full review coming soon 📱 #tech #gadgets',
      comments: 321,
      timestamp: '3d ago'
    },
  ],
  facebook: [
    {
      id: 1,
      author: 'John Wilson',
      authorTitle: 'Community Manager',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
      content: 'Great news! Our community just hit 100K members! 🎉 Thanks to everyone for being part of this amazing journey.',
      image: 'https://picsum.photos/500/300?random=19',
      likes: 1234,
      comments: 156,
      timestamp: '6h ago',
    },
    {
      id: 2,
      author: 'Lisa Anderson',
      authorTitle: 'Event Organizer',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa',
      content: 'Excited to announce our upcoming webinar series! Join us for expert talks on digital transformation.',
      image: 'https://picsum.photos/500/300?random=20',
      likes: 567,
      comments: 89,
      timestamp: '12h ago',
    },
    {
      id: 3,
      author: 'Mike Chen',
      authorTitle: 'Content Creator',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
      content: 'New blog post live! "10 Tips for Remote Work Success" - Check it out and share your thoughts!',
      image: 'https://picsum.photos/500/300?random=21',
      likes: 892,
      comments: 124,
      timestamp: '1d ago',
    },
    {
      id: 4,
      author: 'Rachel Green',
      authorTitle: 'Brand Ambassador',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rachel',
      content: 'Loving the new product launch! Can\'t wait to share it with everyone. #NewProduct #Innovation',
      image: 'https://picsum.photos/500/300?random=22',
      likes: 445,
      comments: 56,
      timestamp: '2d ago',
    },
    {
      id: 5,
      author: 'Tom Bradley',
      authorTitle: 'Marketing Lead',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Tom',
      content: 'Our Q3 campaign results are in! Exceeded targets by 25%. Huge thanks to the entire team!',
      image: 'https://picsum.photos/500/300?random=23',
      likes: 678,
      comments: 92,
      timestamp: '3d ago',
    },
    {
      id: 6,
      author: 'Sophie Turner',
      authorTitle: 'Creative Director',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sophie',
      content: 'Behind the scenes look at our creative process. Swipe to see the magic happen! ✨',
      image: 'https://picsum.photos/500/300?random=24',
      likes: 1203,
      comments: 156,
      timestamp: '4d ago',
    },
  ],
  twitter: [
    {
      id: 1,
      author: 'Tech News Daily',
      authorTitle: '@technewsdaily',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=TechNews',
      content: 'Breaking: New AI breakthrough announced today. This could change everything we know about machine learning. 🚀',
      image: 'https://picsum.photos/500/300?random=25',
      likes: 5234,
      comments: 892,
      timestamp: '2h ago',
    },
    {
      id: 2,
      author: 'Dev Tips',
      authorTitle: '@devtips',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=DevTips',
      content: 'Pro tip: Use CSS Grid for complex layouts. It\'s more powerful than you think! 💡',
      image: 'https://picsum.photos/500/300?random=26',
      likes: 3456,
      comments: 567,
      timestamp: '4h ago',
    },
    {
      id: 3,
      author: 'Startup Insider',
      authorTitle: '@startupinsider',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Startup',
      content: 'Funding round closed! Series B raised $50M for innovative fintech startup. Congratulations! 🎉',
      image: 'https://picsum.photos/500/300?random=27',
      likes: 2345,
      comments: 456,
      timestamp: '8h ago',
    },
    {
      id: 4,
      author: 'Design Weekly',
      authorTitle: '@designweekly',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Design',
      content: 'The best design systems of 2024. Which one is your favorite? 🎨',
      image: 'https://picsum.photos/500/300?random=28',
      likes: 1876,
      comments: 234,
      timestamp: '1d ago',
    },
    {
      id: 5,
      author: 'Web Dev Magazine',
      authorTitle: '@webdevmag',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=WebDev',
      content: 'React 19 is out! Check out the new features and improvements. Full article in our latest issue.',
      image: 'https://picsum.photos/500/300?random=29',
      likes: 4567,
      comments: 789,
      timestamp: '2d ago',
    },
    {
      id: 6,
      author: 'Code Quality',
      authorTitle: '@codequality',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Quality',
      content: 'Testing best practices: Unit tests, integration tests, and E2E tests explained. Read our guide! 🧪',
      image: 'https://picsum.photos/500/300?random=30',
      likes: 2890,
      comments: 345,
      timestamp: '3d ago',
    },
  ],
  tiktok: [
    {
      id: 1,
      author: 'Alex Creator',
      authorTitle: '@alexcreator',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
      content: 'POV: You just discovered this productivity hack 🤯',
      image: 'https://picsum.photos/500/300?random=31',
      likes: 234567,
      comments: 12345,
      timestamp: '4h ago',
    },
    {
      id: 2,
      author: 'Dance Moves',
      authorTitle: '@dancemoves',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dance',
      content: 'New choreography drop! 💃 Who can nail this? #DanceChallenge',
      image: 'https://picsum.photos/500/300?random=32',
      likes: 567890,
      comments: 45678,
      timestamp: '6h ago',
    },
    {
      id: 3,
      author: 'Cooking with Love',
      authorTitle: '@cookingwithlove',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Cooking',
      content: 'This 5-minute recipe will blow your mind! 🍳✨',
      image: 'https://picsum.photos/500/300?random=33',
      likes: 345678,
      comments: 23456,
      timestamp: '12h ago',
    },
    {
      id: 4,
      author: 'Tech Hacks',
      authorTitle: '@techhacks',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=TechHacks',
      content: 'iPhone trick nobody knows about 📱 #TechTips',
      image: 'https://picsum.photos/500/300?random=34',
      likes: 678901,
      comments: 56789,
      timestamp: '1d ago',
    },
    {
      id: 5,
      author: 'Fitness Guru',
      authorTitle: '@fitnessguru',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fitness',
      content: '30-day transformation challenge! Who\'s in? 💪 #FitnessTok',
      image: 'https://picsum.photos/500/300?random=35',
      likes: 456789,
      comments: 34567,
      timestamp: '2d ago',
    },
    {
      id: 6,
      author: 'Comedy Central',
      authorTitle: '@comedycentral',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Comedy',
      content: 'When you try to be productive on Monday 😂 #Relatable',
      image: 'https://picsum.photos/500/300?random=36',
      likes: 789012,
      comments: 67890,
      timestamp: '3d ago',
    },
  ],
};

// Mock notifications
const MOCK_NOTIFICATIONS = [
  {
    id: 1,
    type: 'like',
    message: 'Sarah Chen liked your post',
    timestamp: '2h ago',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    read: false,
  },
  {
    id: 2,
    type: 'comment',
    message: 'Marcus Johnson commented on your post',
    timestamp: '4h ago',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus',
    read: false,
  },
  {
    id: 3,
    type: 'follow',
    message: 'Dr. Emily Rodriguez started following you',
    timestamp: '6h ago',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    read: true,
  },
  {
    id: 4,
    type: 'share',
    message: 'Alex Thompson shared your post',
    timestamp: '1d ago',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    read: true,
  },
  {
    id: 5,
    type: 'mention',
    message: 'Jennifer Lee mentioned you in a comment',
    timestamp: '2d ago',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jennifer',
    read: true,
  },
  {
    id: 6,
    type: 'like',
    message: 'David Park liked your post',
    timestamp: '3d ago',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    read: true,
  },
];

// Mock messages
const MOCK_MESSAGES = [
  {
    id: 1,
    name: 'Sarah Chen',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    lastMessage: 'That sounds great! Let\'s schedule a call.',
    timestamp: '2h ago',
    unread: true,
  },
  {
    id: 2,
    name: 'Marcus Johnson',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus',
    lastMessage: 'Thanks for the feedback on the proposal',
    timestamp: '4h ago',
    unread: true,
  },
  {
    id: 3,
    name: 'Dr. Emily Rodriguez',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    lastMessage: 'Looking forward to our collaboration',
    timestamp: '1d ago',
    unread: false,
  },
  {
    id: 4,
    name: 'Alex Thompson',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    lastMessage: 'Can you review the design mockups?',
    timestamp: '2d ago',
    unread: false,
  },
  {
    id: 5,
    name: 'Jennifer Lee',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jennifer',
    lastMessage: 'The campaign results exceeded expectations',
    timestamp: '3d ago',
    unread: false,
  },
  {
    id: 6,
    name: 'David Park',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    lastMessage: 'Merged the PR, great work!',
    timestamp: '4d ago',
    unread: false,
  },
];

const ALL_PLATFORMS = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    icon: '💼',
    color: '#0A66C2',
    description: 'Professional network',
    active: true,
    fabText: 'Post',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    icon: '📺',
    color: '#FF0000',
    description: 'Video platform',
    active: true,
    fabText: 'Upload',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    icon: '📷',
    color: '#E4405F',
    description: 'Photo sharing',
    active: true,
    fabText: 'Share',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    icon: '👥',
    color: '#1877F2',
    description: 'Social network',
    active: false,
    fabText: 'Post',
  },
  {
    id: 'twitter',
    name: 'Twitter',
    icon: '𝕏',
    color: '#000000',
    description: 'Microblogging',
    active: false,
    fabText: 'Tweet',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    icon: '🎵',
    color: '#000000',
    description: 'Short videos',
    active: false,
    fabText: 'Create',
  },
];

// Initialize platforms from localStorage or use defaults
function initializePlatforms() {
  const saved = localStorage.getItem('socialhub_platforms');
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      return ALL_PLATFORMS;
    }
  }
  return ALL_PLATFORMS;
}

export default function Home() {
  const { user, loading: authLoading, isAuthenticated, logout } = useAuth();
  const { isDark, accentColor, toggleTheme } = useTheme();
  const [currentPlatform, setCurrentPlatform] = useState('linkedin');
  const [currentView, setCurrentView] = useState('home');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [platformManagerOpen, setPlatformManagerOpen] = useState(false);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [postContent, setPostContent] = useState('');
  const [isPosting, setIsPosting] = useState(false);
  const [platforms, setPlatforms] = useState(() => initializePlatforms());

  const activePlatforms = platforms.filter((p: any) => p.active);
  const activePlatform = platforms.find((p: any) => p.id === currentPlatform);

  const handleTogglePlatform = (platformId: string) => {
    setPlatforms((prevPlatforms: any) => {
      const updated = prevPlatforms.map((p: any) =>
        p.id === platformId ? { ...p, active: !p.active } : p
      );
      localStorage.setItem('socialhub_platforms', JSON.stringify(updated));
      return updated;
    });
  };

  const handleCreatePost = async () => {
    if (!postContent.trim()) return;
    
    setIsPosting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setPostContent('');
    setShowCreatePost(false);
    setIsPosting(false);
    console.log(`Posted to ${activePlatform?.name}`);
  };

  const renderContent = () => {
    if (currentView === 'notifications') {
      return (
        <div className="p-4 pb-20">
          <h2 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>Notifications</h2>
          <div className="space-y-3">
            {MOCK_NOTIFICATIONS.map(notif => (
              <div
                key={notif.id}
                className={`p-4 rounded-xl ${
                  notif.read
                    ? isDark ? 'bg-gray-800' : 'bg-gray-50'
                    : isDark ? 'bg-gray-700' : 'bg-blue-50'
                } cursor-pointer hover:shadow-md transition-shadow`}
              >
                <div className="flex items-start gap-3">
                  <img src={notif.avatar} alt={notif.message} className="w-10 h-10 rounded-full" />
                  <div className="flex-1">
                    <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {notif.message}
                    </p>
                    <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      {notif.timestamp}
                    </p>
                  </div>
                  {!notif.read && (
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: accentColor }} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (currentView === 'messages') {
      return (
        <div className="p-4 pb-20">
          <h2 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>Messages</h2>
          <div className="space-y-3">
            {MOCK_MESSAGES.map(msg => (
              <div
                key={msg.id}
                className={`p-4 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-white'} cursor-pointer hover:shadow-md transition-shadow border ${
                  isDark ? 'border-gray-700' : 'border-gray-200'
                }`}
              >
                <div className="flex items-start gap-3">
                  <img src={msg.avatar} alt={msg.name} className="w-10 h-10 rounded-full" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {msg.name}
                      </p>
                      <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        {msg.timestamp}
                      </p>
                    </div>
                    <p className={`text-sm truncate ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      {msg.lastMessage}
                    </p>
                  </div>
                  {msg.unread && (
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: accentColor }} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (currentView === 'profile') {
      const connectedPlatforms = platforms.filter((p: any) => p.active);
      const availablePlatforms = platforms.filter((p: any) => !p.active);

      return (
        <div className="p-4 pb-20">
          <h2 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>Profile</h2>
          
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-md p-6 mb-6`}>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white" style={{ backgroundColor: accentColor }}>
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{user?.name}</h3>
                <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Active on {connectedPlatforms.length} platform{connectedPlatforms.length !== 1 ? 's' : ''}</p>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h3 className={`text-lg font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>Connected Platforms</h3>
            <div className="space-y-2">
              {connectedPlatforms.length > 0 ? (
                connectedPlatforms.map((platform: any) => (
                  <div key={platform.id} className={`p-4 rounded-xl flex items-center justify-between ${isDark ? 'bg-gray-800' : 'bg-white'} border ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{platform.icon}</span>
                      <div>
                        <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{platform.name}</p>
                        <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{platform.description}</p>
                      </div>
                    </div>
                    <button onClick={() => handleTogglePlatform(platform.id)} className="px-3 py-1 rounded-lg text-sm font-semibold text-white transition-opacity hover:opacity-80" style={{ backgroundColor: accentColor }}>Connected</button>
                  </div>
                ))
              ) : (
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>No platforms connected yet</p>
              )}
            </div>
          </div>

          {availablePlatforms.length > 0 && (
            <div>
              <h3 className={`text-lg font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>Add Platforms</h3>
              <div className="space-y-2">
                {availablePlatforms.map((platform: any) => (
                  <div key={platform.id} className={`p-4 rounded-xl flex items-center justify-between ${isDark ? 'bg-gray-800' : 'bg-white'} border ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{platform.icon}</span>
                      <div>
                        <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{platform.name}</p>
                        <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{platform.description}</p>
                      </div>
                    </div>
                    <button onClick={() => handleTogglePlatform(platform.id)} className={`px-3 py-1 rounded-lg text-sm font-semibold transition-colors ${isDark ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>+ Add</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      );
    }

    if (currentView === 'settings') {
      return (
        <div className="p-6 pb-20">
          <h2 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>Settings</h2>
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-md p-6 space-y-6`}>
            <div>
              <label className={`block text-sm font-semibold mb-3 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                Appearance
              </label>
              <button
                onClick={toggleTheme}
                className={`w-full px-4 py-3 rounded-xl font-semibold transition-colors ${
                  isDark
                    ? 'bg-gray-700 text-white hover:bg-gray-600'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                {isDark ? '🌙 Dark Mode' : '☀️ Light Mode'}
              </button>
            </div>

            <AccentColorPicker
              currentColor={accentColor}
              onColorChange={(color) => {
                localStorage.setItem('accentColor', color);
                window.location.reload();
              }}
              isDark={isDark}
            />
          </div>
        </div>
      );
    }

    // Home view - show feeds
    return (
      <div className="space-y-4 p-4 pb-32">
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
          <div className="space-y-4">
            {MOCK_FEEDS.youtube.map(video => (
              <div key={video.id} className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow`}>
                <div className="relative">
                  <img src={video.thumbnail} alt={video.title} className="w-full h-48 object-cover" />
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white px-2 py-1 rounded text-xs font-semibold">
                    {video.duration}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className={`font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{video.title}</h3>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{video.channel}</p>
                  <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'} mt-1`}>
                    {video.views} • {video.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
        {currentPlatform === 'instagram' && (
          <div className="space-y-4">
            {MOCK_FEEDS.instagram.map(post => (
              <div key={post.id} className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-md overflow-hidden`}>
                <div className="p-4 flex items-center gap-3">
                  <img src={post.avatar} alt={post.username} className="w-10 h-10 rounded-full" />
                  <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{post.username}</span>
                </div>
                <img src={post.image} alt="Post" className="w-full" />
                <div className="p-4">
                  <div className="flex items-center gap-4 mb-3">
                    <button className={isDark ? 'text-white' : 'text-gray-800'}>❤️ {post.likes}</button>
                    <button className={isDark ? 'text-white' : 'text-gray-800'}>💬 {post.comments}</button>
                    <button className={isDark ? 'text-white' : 'text-gray-800'}>📤</button>
                  </div>
                  <p className={`${isDark ? 'text-gray-300' : 'text-gray-800'}`}>
                    <span className="font-semibold">{post.username}</span> {post.caption}
                  </p>
                  <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'} mt-2`}>{post.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        )}
        {currentPlatform === 'facebook' && MOCK_FEEDS.facebook.map(post => (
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
        {currentPlatform === 'twitter' && MOCK_FEEDS.twitter.map(post => (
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
        {currentPlatform === 'tiktok' && MOCK_FEEDS.tiktok.map(post => (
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
    return <LoginScreen isDark={isDark} accentColor={accentColor} />;
  }

  // Auto-set home view on first login
  if (currentView !== 'home' && !authLoading && isAuthenticated) {
    // Home view is already default
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-950 p-4">
      <div className={`w-full max-w-md h-[844px] ${isDark ? 'bg-gray-900' : 'bg-white'} rounded-3xl shadow-2xl overflow-hidden flex flex-col relative`}>
        <SideDrawer
          isOpen={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          onNavigate={setCurrentView}
          currentView={currentView}
          userName={user?.name || 'User'}
          userEmail={user?.email || 'user@example.com'}
          isDark={isDark}
          accentColor={accentColor}
          onLogout={logout}
        />
        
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

        {/* Content */}
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          {renderContent()}
        </div>

        {/* Platform Tabs - Bottom Scrollable Bar */}
        {currentView === 'home' && activePlatforms.length > 0 && (
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} border-t ${isDark ? 'border-gray-700' : 'border-gray-200'} overflow-x-auto flex gap-2 p-2 hide-scrollbar`}>
            {activePlatforms.map((platform: any) => (
              <button
                key={platform.id}
                onClick={() => setCurrentPlatform(platform.id)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors text-sm ${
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

        {/* Bottom Navigation */}
        <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} border-t ${isDark ? 'border-gray-700' : 'border-gray-200'} p-4 flex gap-4`}>
          <button
            onClick={() => setCurrentView('home')}
            className={`flex-1 py-2 rounded-lg transition-colors text-sm ${
              currentView === 'home'
                ? 'text-white'
                : isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'
            }`}
            style={currentView === 'home' ? { backgroundColor: accentColor } : {}}
          >
            🏠
          </button>
          <button
            onClick={() => setCurrentView('notifications')}
            className={`flex-1 py-2 rounded-lg transition-colors text-sm relative ${
              currentView === 'notifications'
                ? 'text-white'
                : isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'
            }`}
            style={currentView === 'notifications' ? { backgroundColor: accentColor } : {}}
          >
            🔔
            {MOCK_NOTIFICATIONS.some(n => !n.read) && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ backgroundColor: accentColor }} />
            )}
          </button>
          <button
            onClick={() => setCurrentView('messages')}
            className={`flex-1 py-2 rounded-lg transition-colors text-sm relative ${
              currentView === 'messages'
                ? 'text-white'
                : isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'
            }`}
            style={currentView === 'messages' ? { backgroundColor: accentColor } : {}}
          >
            💬
            {MOCK_MESSAGES.some(m => m.unread) && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ backgroundColor: accentColor }} />
            )}
          </button>
          <button
            onClick={() => setCurrentView('profile')}
            className={`flex-1 py-2 rounded-lg transition-colors text-sm ${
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
            className={`flex-1 py-2 rounded-lg transition-colors text-sm ${
              currentView === 'settings'
                ? 'text-white'
                : isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'
            }`}
            style={currentView === 'settings' ? { backgroundColor: accentColor } : {}}
          >
            ⚙️
          </button>
        </div>

        {/* Floating Action Button - Platform Specific */}
        {currentView === 'home' && (
          <button
            onClick={() => setShowCreatePost(true)}
            className="absolute bottom-24 right-4 w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-110 active:scale-95 flex items-center justify-center text-white text-2xl z-30"
            style={{ backgroundColor: accentColor }}
            title={`${activePlatform?.fabText} on ${activePlatform?.name}`}
          >
            ➕
          </button>
        )}

        {/* Platform Manager Modal */}
        <PlatformManager
          isOpen={platformManagerOpen}
          onClose={() => setPlatformManagerOpen(false)}
          platforms={platforms}
          onTogglePlatform={handleTogglePlatform}
          isDark={isDark}
          accentColor={accentColor}
        />

        {/* Create Post Modal */}
        {showCreatePost && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end">
            <div className={`w-full ${isDark ? 'bg-gray-900' : 'bg-white'} rounded-t-3xl shadow-2xl p-6 animate-slide-up`}>
              <div className="flex items-center justify-between mb-4">
                <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {activePlatform?.fabText} on {activePlatform?.name}
                </h2>
                <button
                  onClick={() => setShowCreatePost(false)}
                  className={`p-2 rounded-full ${isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}
                >
                  ✕
                </button>
              </div>

              <div className="mb-4">
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-2`}>
                  Posting to <span className="font-semibold">{activePlatform?.name}</span>
                </p>
                <textarea
                  value={postContent}
                  onChange={(e) => setPostContent(e.target.value)}
                  placeholder={`What's on your mind for ${activePlatform?.name}?`}
                  className={`w-full p-4 rounded-xl border ${isDark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300 text-gray-900'} focus:ring-2 focus:ring-purple-500 outline-none resize-none`}
                  rows={4}
                />
              </div>

              <div className="flex gap-2 mb-4">
                <button className={`px-4 py-2 rounded-lg transition-colors ${isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'}`}>
                  📷 Add Media
                </button>
                <button className={`px-4 py-2 rounded-lg transition-colors ${isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'}`}>
                  😊 Emoji
                </button>
              </div>

              <button
                onClick={handleCreatePost}
                disabled={!postContent.trim() || isPosting}
                className="w-full py-3 rounded-xl font-semibold text-white transition-opacity disabled:opacity-50"
                style={{ backgroundColor: accentColor }}
              >
                {isPosting ? `${activePlatform?.fabText}ing...` : activePlatform?.fabText}
              </button>
            </div>
          </div>
        )}

        <style>{`
          @keyframes slideUp {
            from {
              transform: translateY(100%);
              opacity: 0;
            }
            to {
              transform: translateY(0);
              opacity: 1;
            }
          }
          .animate-slide-up {
            animation: slideUp 0.3s ease-out;
          }
          .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          .hide-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
        `}</style>
      </div>
    </div>
  );
}

