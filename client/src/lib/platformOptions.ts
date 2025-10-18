export const PLATFORM_OPTIONS = {
  linkedin: [
    { id: 'post', label: 'Start a post', icon: '📝' },
    { id: 'article', label: 'Write an article', icon: '📄' },
    { id: 'live', label: 'Go live', icon: '🔴' },
  ],
  youtube: [
    { id: 'upload', label: 'Upload video', icon: '📹' },
    { id: 'stream', label: 'Go live', icon: '🔴' },
    { id: 'short', label: 'Create short', icon: '⏱️' },
  ],
  instagram: [
    { id: 'post', label: 'Post', icon: '📷' },
    { id: 'story', label: 'Story', icon: '📖' },
    { id: 'reel', label: 'Reel', icon: '🎬' },
  ],
  facebook: [
    { id: 'post', label: 'Create post', icon: '📝' },
    { id: 'live', label: 'Go live', icon: '🔴' },
    { id: 'video', label: 'Share video', icon: '🎥' },
  ],
  twitter: [
    { id: 'tweet', label: 'Post', icon: '✍️' },
    { id: 'thread', label: 'Thread', icon: '🧵' },
    { id: 'media', label: 'Media', icon: '🖼️' },
  ],
  tiktok: [
    { id: 'upload', label: 'Upload video', icon: '📹' },
    { id: 'live', label: 'Go live', icon: '🔴' },
    { id: 'draft', label: 'Draft', icon: '📋' },
  ],
};

export type PlatformId = keyof typeof PLATFORM_OPTIONS;

export function getPlatformOptions(platformId: string) {
  return PLATFORM_OPTIONS[platformId as PlatformId] || PLATFORM_OPTIONS.linkedin;
}

