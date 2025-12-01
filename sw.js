// Service Worker for LLM Prompt Generator PWA
const CACHE_NAME = 'prompt-generator-v1.0.0';
const STATIC_CACHE_NAME = 'prompt-generator-static-v1.0.0';

// Files to cache immediately
const STATIC_FILES = [
    '/',
    '/index.html',
    '/styles.css',
    '/app.js',
    '/manifest.json',
    '/icon.svg',
    'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=JetBrains+Mono:wght@400;600&display=swap'
];

// Installation event
self.addEventListener('install', event => {
    console.log('Service Worker: Installing...');
    
    event.waitUntil(
        caches.open(STATIC_CACHE_NAME)
            .then(cache => {
                console.log('Service Worker: Caching static files');
                return cache.addAll(STATIC_FILES);
            })
            .then(() => {
                console.log('Service Worker: Static files cached successfully');
                return self.skipWaiting();
            })
            .catch(error => {
                console.error('Service Worker: Failed to cache static files:', error);
            })
    );
});

// Activation event
self.addEventListener('activate', event => {
    console.log('Service Worker: Activating...');
    
    event.waitUntil(
        caches.keys()
            .then(cacheNames => {
                return Promise.all(
                    cacheNames.map(cacheName => {
                        // Delete old caches
                        if (cacheName !== CACHE_NAME && cacheName !== STATIC_CACHE_NAME) {
                            console.log('Service Worker: Deleting old cache:', cacheName);
                            return caches.delete(cacheName);
                        }
                    })
                );
            })
            .then(() => {
                console.log('Service Worker: Activated successfully');
                return self.clients.claim();
            })
    );
});

// Fetch event
self.addEventListener('fetch', event => {
    // Skip non-GET requests
    if (event.request.method !== 'GET') {
        return;
    }
    
    // Skip external requests (except Google Fonts)
    const url = new URL(event.request.url);
    const isExternalRequest = url.origin !== self.location.origin;
    const isGoogleFonts = url.hostname.includes('fonts.googleapis.com') || url.hostname.includes('fonts.gstatic.com');
    
    if (isExternalRequest && !isGoogleFonts) {
        return;
    }
    
    event.respondWith(handleFetchRequest(event.request));
});

async function handleFetchRequest(request) {
    const url = new URL(request.url);
    
    try {
        // For navigation requests, try network first, then cache
        if (request.mode === 'navigate') {
            try {
                const networkResponse = await fetch(request);
                
                // Cache the response
                const cache = await caches.open(CACHE_NAME);
                cache.put(request, networkResponse.clone());
                
                return networkResponse;
            } catch (error) {
                console.log('Service Worker: Network failed, trying cache for navigation');
                const cachedResponse = await caches.match(request);
                
                if (cachedResponse) {
                    return cachedResponse;
                }
                
                // Return the main page if nothing is cached
                return caches.match('/') || new Response('Offline - Please try again later');
            }
        }
        
        // For static files, use cache first strategy
        const cachedResponse = await caches.match(request);
        if (cachedResponse) {
            // Update cache in background for next time
            updateCache(request);
            return cachedResponse;
        }
        
        // Try network for non-cached requests
        try {
            const networkResponse = await fetch(request);
            
            // Cache successful responses
            if (networkResponse.ok) {
                const cache = await caches.open(CACHE_NAME);
                cache.put(request, networkResponse.clone());
            }
            
            return networkResponse;
        } catch (error) {
            console.log('Service Worker: Network request failed:', request.url);
            
            // Return offline fallback if available
            return getOfflineFallback(request);
        }
        
    } catch (error) {
        console.error('Service Worker: Fetch error:', error);
        return getOfflineFallback(request);
    }
}

// Background cache update
async function updateCache(request) {
    try {
        const networkResponse = await fetch(request);
        
        if (networkResponse.ok) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(request, networkResponse);
        }
    } catch (error) {
        // Silently fail for background updates
        console.log('Service Worker: Background cache update failed:', error.message);
    }
}

// Get offline fallback
function getOfflineFallback(request) {
    const url = new URL(request.url);
    
    // Return offline page for navigation requests
    if (request.mode === 'navigate') {
        return caches.match('/') || new Response(
            `<!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Offline - Prompt Generator</title>
                <style>
                    body {
                        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        min-height: 100vh;
                        margin: 0;
                        background: #F8F9FA;
                        color: #1A202C;
                        text-align: center;
                        padding: 20px;
                    }
                    .container {
                        max-width: 400px;
                    }
                    h1 { color: #007AFF; margin-bottom: 16px; }
                    p { color: #718096; line-height: 1.5; }
                </style>
            </head>
            <body>
                <div class="container">
                    <h1>You're Offline</h1>
                    <p>Please check your internet connection and try again.</p>
                    <p>Your saved prompts and templates are still available.</p>
                </div>
            </body>
            </html>`,
            {
                headers: { 'Content-Type': 'text/html' }
            }
        );
    }
    
    // Return a simple offline response for other requests
    return new Response('Resource unavailable offline', {
        status: 503,
        statusText: 'Service Unavailable'
    });
}

// Handle messages from the main thread
self.addEventListener('message', event => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
    
    if (event.data && event.data.type === 'GET_VERSION') {
        event.ports[0].postMessage({ version: CACHE_NAME });
    }
    
    if (event.data && event.data.type === 'CLEAR_CACHE') {
        caches.delete(CACHE_NAME).then(() => {
            event.ports[0].postMessage({ success: true });
        });
    }
});

// Background sync for offline actions
self.addEventListener('sync', event => {
    if (event.tag === 'background-sync') {
        console.log('Service Worker: Background sync triggered');
        event.waitUntil(doBackgroundSync());
    }
});

async function doBackgroundSync() {
    try {
        // Perform any background tasks when back online
        console.log('Service Worker: Performing background sync');
        
        // You could implement:
        // - Sync saved prompts to cloud
        // - Update cached data
        // - Send analytics
        
    } catch (error) {
        console.error('Service Worker: Background sync failed:', error);
    }
}

// Push notifications (for future use)
self.addEventListener('push', event => {
    if (event.data) {
        const data = event.data.json();
        const options = {
            body: data.body || 'New update available',
            icon: '/icon-192.png',
            badge: '/icon-192.png',
            tag: 'prompt-generator-notification',
            actions: [
                {
                    action: 'open',
                    title: 'Open App'
                },
                {
                    action: 'dismiss',
                    title: 'Dismiss'
                }
            ]
        };
        
        event.waitUntil(
            self.registration.showNotification(data.title || 'Prompt Generator', options)
        );
    }
});

// Handle notification clicks
self.addEventListener('notificationclick', event => {
    event.notification.close();
    
    if (event.action === 'open' || !event.action) {
        event.waitUntil(
            clients.openWindow('/')
        );
    }
});

// Error handling
self.addEventListener('error', event => {
    console.error('Service Worker: Global error:', event.error);
});

self.addEventListener('unhandledrejection', event => {
    console.error('Service Worker: Unhandled promise rejection:', event.reason);
});