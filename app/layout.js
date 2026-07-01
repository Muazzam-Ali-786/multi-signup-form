import { Inter } from 'next/font/google';
import './globals.css';
import MUIProvider from './providers';
import Navbar from './components/layout/Navbar';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'FormFlow — Multi-Step Signup',
    template: '%s | FormFlow',
  },
  description:
    'A premium multi-step signup form PWA with real-time validation, auto-save, offline support, and beautiful Material UI animations.',
  keywords: ['signup', 'registration', 'form', 'pwa', 'multi-step', 'formik'],
  authors: [{ name: 'FormFlow' }],
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'FormFlow',
  },
  openGraph: {
    title: 'FormFlow — Multi-Step Signup',
    description: 'Premium multi-step signup form with offline support',
    type: 'website',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#6C63FF',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
      </head>
      <body>
        <MUIProvider>
          <Navbar />
          <main>{children}</main>
        </MUIProvider>
      </body>
    </html>
  );
}
