export default function manifest() {
  return {
    name: 'FormFlow — Multi-Step Signup',
    short_name: 'FormFlow',
    description: 'A premium multi-step signup form PWA with offline support and beautiful animations.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0D0D1A',
    theme_color: '#6C63FF',
    orientation: 'portrait-primary',
    categories: ['productivity', 'utilities'],
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
    shortcuts: [
      {
        name: 'Start Signup',
        short_name: 'Signup',
        description: 'Start a new registration',
        url: '/signup',
      },
    ],
  };
}
