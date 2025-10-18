import { useEffect, useState } from 'react';

interface ServiceWorkerState {
  isSupported: boolean;
  isInstalled: boolean;
  isUpdating: boolean;
  updateAvailable: boolean;
}

export function useServiceWorker() {
  const [state, setState] = useState<ServiceWorkerState>({
    isSupported: 'serviceWorker' in navigator,
    isInstalled: false,
    isUpdating: false,
    updateAvailable: false,
  });

  useEffect(() => {
    if (!state.isSupported) {
      console.log('[PWA] Service Worker not supported');
      return;
    }

    const registerServiceWorker = async () => {
      try {
        console.log('[PWA] Registering Service Worker...');
        const registration = await navigator.serviceWorker.register('/service-worker.js', {
          scope: '/',
        });

        setState((prev) => ({ ...prev, isInstalled: true }));
        console.log('[PWA] Service Worker registered successfully');

        // Check for updates periodically
        const checkForUpdates = () => {
          registration.update().catch((error) => {
            console.error('[PWA] Error checking for updates:', error);
          });
        };

        // Check for updates every hour
        const updateInterval = setInterval(checkForUpdates, 60 * 60 * 1000);

        // Listen for updates
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;
          if (!newWorker) return;

          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'activated') {
              setState((prev) => ({ ...prev, updateAvailable: true }));
              console.log('[PWA] Update available');
            }
          });
        });

        // Cleanup
        return () => {
          clearInterval(updateInterval);
        };
      } catch (error) {
        console.error('[PWA] Service Worker registration failed:', error);
        setState((prev) => ({ ...prev, isInstalled: false }));
      }
    };

    registerServiceWorker();
  }, [state.isSupported]);

  const updateServiceWorker = () => {
    if (!state.isSupported || !state.updateAvailable) return;

    setState((prev) => ({ ...prev, isUpdating: true }));

    if (navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage({ type: 'SKIP_WAITING' });

      // Reload the page after the new service worker takes over
      let refreshing = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!refreshing) {
          refreshing = true;
          window.location.reload();
        }
      });
    }
  };

  return {
    ...state,
    updateServiceWorker,
  };
}

