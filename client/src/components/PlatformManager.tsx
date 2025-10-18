import React from 'react';
import { X, Check } from 'lucide-react';

interface Platform {
  id: string;
  name: string;
  icon: string;
  color: string;
  description?: string;
  active: boolean;
}

interface PlatformManagerProps {
  isOpen: boolean;
  onClose: () => void;
  platforms: Platform[];
  onTogglePlatform: (platformId: string) => void;
  isDark: boolean;
  accentColor: string;
}

export const PlatformManager: React.FC<PlatformManagerProps> = ({
  isOpen,
  onClose,
  platforms,
  onTogglePlatform,
  isDark,
  accentColor,
}) => {
  if (!isOpen) return null;

  const activePlatforms = platforms.filter(p => p.active);
  const inactivePlatforms = platforms.filter(p => !p.active);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className={`${isDark ? 'bg-gray-900' : 'bg-white'} rounded-3xl shadow-2xl w-full max-w-md max-h-[600px] overflow-hidden flex flex-col`}>
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Manage Platforms
            </h2>
            <button
              onClick={onClose}
              className={`p-2 rounded-full transition-colors ${isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {activePlatforms.length > 0 && (
            <div className="mb-6">
              <h3 className={`text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-3`}>
                ACTIVE PLATFORMS
              </h3>
              <div className="space-y-2">
                {activePlatforms.map(platform => (
                  <div
                    key={platform.id}
                    className={`flex items-center justify-between p-4 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{platform.icon}</span>
                      <div>
                        <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          {platform.name}
                        </p>
                        {platform.description && (
                          <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                            {platform.description}
                          </p>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => onTogglePlatform(platform.id)}
                      className="p-2 rounded-full transition-colors"
                      style={{ backgroundColor: accentColor, color: 'white' }}
                    >
                      <Check className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {inactivePlatforms.length > 0 && (
            <div>
              <h3 className={`text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-3`}>
                AVAILABLE PLATFORMS
              </h3>
              <div className="space-y-2">
                {inactivePlatforms.map(platform => (
                  <div
                    key={platform.id}
                    className={`flex items-center justify-between p-4 rounded-xl cursor-pointer transition-colors ${
                      isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{platform.icon}</span>
                      <div>
                        <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          {platform.name}
                        </p>
                        {platform.description && (
                          <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                            {platform.description}
                          </p>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => onTogglePlatform(platform.id)}
                      className={`p-2 rounded-full transition-colors ${
                        isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-200'
                      }`}
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

function Plus({ className }: { className: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  );
}

