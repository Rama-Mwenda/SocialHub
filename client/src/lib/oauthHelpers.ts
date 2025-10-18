/**
 * OAuth Helper Functions
 * Generates OAuth login URLs for different providers
 */

const OAUTH_PORTAL_URL = import.meta.env.VITE_OAUTH_PORTAL_URL || 'https://oauth.manus.im';
const APP_ID = import.meta.env.VITE_APP_ID || '';

// Get the current redirect URI (where OAuth will redirect back after login)
function getRedirectUri(): string {
  const baseUrl = window.location.origin;
  return `${baseUrl}/api/oauth/callback`;
}

// Encode redirect URI for state parameter
function encodeState(redirectUri: string): string {
  return btoa(redirectUri);
}

/**
 * Generate OAuth login URL for a specific provider
 * @param provider - OAuth provider (google, meta, linkedin, email)
 * @returns Full OAuth login URL
 */
export function getOAuthLoginUrl(provider: 'google' | 'meta' | 'linkedin' | 'email'): string {
  const redirectUri = getRedirectUri();
  const state = encodeState(redirectUri);
  
  const params = new URLSearchParams({
    app_id: APP_ID,
    redirect_uri: redirectUri,
    state: state,
    provider: provider,
    response_type: 'code',
  });

  return `${OAUTH_PORTAL_URL}?${params.toString()}`;
}

/**
 * Alternative: Use the simpler Manus OAuth portal URL
 * This is the fallback method if provider-specific URLs don't work
 */
export function getManusOAuthUrl(): string {
  return `${OAUTH_PORTAL_URL}?app_id=${APP_ID}`;
}

/**
 * Handle OAuth redirect for a specific provider
 * @param provider - OAuth provider
 */
export function redirectToOAuth(provider: 'google' | 'meta' | 'linkedin' | 'email'): void {
  const loginUrl = getOAuthLoginUrl(provider);
  window.location.href = loginUrl;
}

/**
 * Handle email-based authentication
 * For email, we might want to show a form instead of redirecting
 */
export function handleEmailAuth(email: string): void {
  const redirectUri = getRedirectUri();
  const state = encodeState(redirectUri);
  
  const params = new URLSearchParams({
    app_id: APP_ID,
    redirect_uri: redirectUri,
    state: state,
    provider: 'email',
    email: email,
    response_type: 'code',
  });

  window.location.href = `${OAUTH_PORTAL_URL}?${params.toString()}`;
}

