import React, { useState } from 'react';
import { X, Loader } from 'lucide-react';
import { getPlatformOptions } from '@/lib/platformOptions';

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  platformId: string;
  platformName: string;
  platformColor: string;
  isDark: boolean;
  accentColor: string;
  onPost: (content: string, option: string) => Promise<void>;
}

export const CreatePostModal: React.FC<CreatePostModalProps> = ({
  isOpen,
  onClose,
  platformId,
  platformName,
  platformColor,
  isDark,
  accentColor,
  onPost,
}) => {
  const [content, setContent] = useState('');
  const [selectedOption, setSelectedOption] = useState('');
  const [isPosting, setIsPosting] = useState(false);

  const options = getPlatformOptions(platformId);

  const handlePost = async () => {
    if (!content.trim() || !selectedOption) return;

    setIsPosting(true);
    try {
      await onPost(content, selectedOption);
      setContent('');
      setSelectedOption('');
      onClose();
    } finally {
      setIsPosting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div
        className={`w-full max-w-md rounded-2xl shadow-2xl overflow-hidden ${
          isDark ? 'bg-gray-900' : 'bg-white'
        }`}
      >
        {/* Header */}
        <div
          className="p-4 flex items-center justify-between text-white"
          style={{ backgroundColor: accentColor }}
        >
          <h2 className="text-lg font-bold">Create on {platformName}</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Platform Options */}
          <div>
            <label className={`block text-sm font-semibold mb-3 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              What would you like to do?
            </label>
            <div className="space-y-2">
              {options.map((option) => (
                <button
                  key={option.id}
                  onClick={() => setSelectedOption(option.id)}
                  className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                    selectedOption === option.id
                      ? isDark
                        ? 'border-gray-400 bg-gray-800'
                        : 'border-gray-400 bg-gray-50'
                      : isDark
                      ? 'border-gray-700 bg-gray-800 hover:border-gray-600'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{option.icon}</span>
                    <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {option.label}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Content Input */}
          {selectedOption && (
            <div>
              <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                Your content
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={`What's on your mind for ${platformName}?`}
                className={`w-full p-3 rounded-lg border-2 resize-none focus:outline-none ${
                  isDark
                    ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus:border-gray-600'
                    : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:border-gray-300'
                }`}
                rows={4}
              />
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              onClick={onClose}
              className={`flex-1 py-2 rounded-lg font-semibold transition-colors ${
                isDark
                  ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Cancel
            </button>
            <button
              onClick={handlePost}
              disabled={!content.trim() || !selectedOption || isPosting}
              className="flex-1 py-2 rounded-lg font-semibold text-white transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              style={{ backgroundColor: accentColor }}
            >
              {isPosting && <Loader className="w-4 h-4 animate-spin" />}
              {isPosting ? 'Posting...' : 'Post'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

