import React from 'react';
import { Heart, MessageCircle, Share2 } from 'lucide-react';

interface FeedCardProps {
  author: string;
  authorTitle?: string;
  avatar: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  timestamp: string;
  isDark: boolean;
}

export const FeedCard: React.FC<FeedCardProps> = ({
  author,
  authorTitle,
  avatar,
  content,
  image,
  likes,
  comments,
  timestamp,
  isDark,
}) => {
  return (
    <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-md overflow-hidden`}>
      <div className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <img src={avatar} alt={author} className="w-12 h-12 rounded-full object-cover" />
          <div>
            <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{author}</h3>
            {authorTitle && (
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{authorTitle}</p>
            )}
            <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{timestamp}</p>
          </div>
        </div>
        <p className={`mb-3 ${isDark ? 'text-gray-300' : 'text-gray-800'}`}>{content}</p>
        {image && (
          <img src={image} alt="Post" className="w-full rounded-lg mb-3 object-cover max-h-64" />
        )}
        <div className={`flex items-center gap-6 pt-3 border-t ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
          <button className={`flex items-center gap-2 transition-colors ${isDark ? 'text-gray-400 hover:text-red-400' : 'text-gray-600 hover:text-red-600'}`}>
            <Heart className="w-4 h-4" /> {likes}
          </button>
          <button className={`flex items-center gap-2 transition-colors ${isDark ? 'text-gray-400 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'}`}>
            <MessageCircle className="w-4 h-4" /> {comments}
          </button>
          <button className={`flex items-center gap-2 transition-colors ${isDark ? 'text-gray-400 hover:text-green-400' : 'text-gray-600 hover:text-green-600'}`}>
            <Share2 className="w-4 h-4" /> Share
          </button>
        </div>
      </div>
    </div>
  );
};

