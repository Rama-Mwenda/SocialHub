import React, { useState } from 'react';
import { Mail, Chrome, Facebook, Linkedin, ArrowRight } from 'lucide-react';

interface LoginScreenProps {
  isDark: boolean;
  accentColor: string;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ isDark, accentColor }) => {
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const providers = [
    {
      id: 'google',
      name: 'Google',
      icon: Chrome,
      color: '#4285F4',
      description: 'Sign in with your Google account',
    },
    {
      id: 'meta',
      name: 'Meta',
      icon: Facebook,
      color: '#1877F2',
      description: 'Sign in with Facebook or Instagram',
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      icon: Linkedin,
      color: '#0A66C2',
      description: 'Sign in with your LinkedIn account',
    },
    {
      id: 'email',
      name: 'Email',
      icon: Mail,
      color: '#EA4335',
      description: 'Sign in with your email address',
    },
  ];

  const handleProviderClick = (providerId: string) => {
    if (providerId === 'email') {
      setSelectedProvider('email');
    } else {
      setIsLoading(true);
      // Simulate OAuth redirect
      setTimeout(() => {
        console.log(`Redirecting to ${providerId} OAuth...`);
        setIsLoading(false);
      }, 1500);
    }
  };

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsLoading(true);
    // Simulate email sign in
    setTimeout(() => {
      console.log(`Signing in with email: ${email}`);
      setIsLoading(false);
      setEmail('');
      setSelectedProvider(null);
    }, 1500);
  };

  const handleBackToProviders = () => {
    setSelectedProvider(null);
    setEmail('');
  };

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-900' : 'bg-white'} flex items-center justify-center p-4`}>
      <div className="w-full max-w-md">
        {/* Logo and Header */}
        <div className="text-center mb-12">
          <div
            className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-bold text-white"
            style={{ backgroundColor: accentColor }}
          >
            🌐
          </div>
          <h1 className={`text-4xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            SocialHub
          </h1>
          <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Your unified social media experience
          </p>
        </div>

        {/* Provider Selection or Email Form */}
        {selectedProvider === null ? (
          <div className="space-y-4">
            <p className={`text-center text-sm font-semibold mb-6 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Choose how to sign in
            </p>

            {providers.map((provider) => {
              const Icon = provider.icon;
              return (
                <button
                  key={provider.id}
                  onClick={() => handleProviderClick(provider.id)}
                  disabled={isLoading}
                  className={`w-full p-4 rounded-xl border-2 transition-all ${
                    isDark
                      ? 'border-gray-700 hover:border-gray-600 bg-gray-800'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-white"
                      style={{ backgroundColor: provider.color }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {provider.name}
                      </p>
                      <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        {provider.description}
                      </p>
                    </div>
                    <ArrowRight className={`w-5 h-5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                  </div>
                </button>
              );
            })}

            {/* Divider */}
            <div className={`flex items-center gap-4 my-6 ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
              <div className="flex-1 h-px bg-current" />
              <span className="text-sm">or</span>
              <div className="flex-1 h-px bg-current" />
            </div>

            {/* Terms */}
            <p className={`text-center text-xs ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
              By signing in, you agree to our{' '}
              <a href="#" className="font-semibold hover:underline">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="#" className="font-semibold hover:underline">
                Privacy Policy
              </a>
            </p>
          </div>
        ) : selectedProvider === 'email' ? (
          <div className="space-y-4">
            <button
              onClick={handleBackToProviders}
              className={`flex items-center gap-2 text-sm font-semibold mb-4 ${isDark ? 'text-gray-400 hover:text-gray-300' : 'text-gray-600 hover:text-gray-900'}`}
            >
              ← Back to providers
            </button>

            <form onSubmit={handleEmailSignIn} className="space-y-4">
              <div>
                <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={`w-full px-4 py-3 rounded-xl border-2 transition-colors ${
                    isDark
                      ? 'border-gray-700 bg-gray-800 text-white placeholder-gray-500 focus:border-gray-600'
                      : 'border-gray-200 bg-white text-gray-900 placeholder-gray-400 focus:border-gray-300'
                  } focus:outline-none`}
                  disabled={isLoading}
                />
              </div>

              <button
                type="submit"
                disabled={!email.trim() || isLoading}
                className="w-full py-3 rounded-xl font-semibold text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg"
                style={{ backgroundColor: accentColor }}
              >
                {isLoading ? 'Signing in...' : 'Continue with Email'}
              </button>
            </form>

            <p className={`text-center text-xs ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
              We'll send you a magic link to sign in securely
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
};

