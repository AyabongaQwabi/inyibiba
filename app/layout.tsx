import Script from 'next/script'
import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Geist, Marcellus } from 'next/font/google'
import './globals.css'
import { I18nProvider } from '@/lib/i18n/context'
import { ThemeProvider } from '@/components/theme-provider'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const marcellus = Marcellus({
  variable: '--font-marcellus',
  weight: '400',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://inyibiba.qwabi.co.za'),
  title: {
    default: 'Inyibiba Yenkolo — South African Rural Cultural Initiative',
    template: '%s | Inyibiba Yenkolo',
  },
  description:
    'A rural cultural initiative for Bantu peoples in South Africa, preserving ancestral faith, living heritage, traditional knowledge, youth empowerment, and rural economic upliftment.',
  generator: 'v0.app',
  keywords: [
    'Bantu heritage',
    'South African culture',
    'ancestral faith',
    'traditional knowledge',
    'rural development',
    'isiXhosa',
    'cultural preservation',
  ],
  openGraph: {
    title: 'Inyibiba Yenkolo — South African Rural Cultural Initiative',
    description:
      'Preserving Heritage. Strengthening Communities. Building the Future.',
    type: 'website',
    siteName: 'Inyibiba Yenkolo',
    locale: 'en_ZA',
    images: [{ url: '/images/rockart-landscape.png', alt: 'Inyibiba Yenkolo' }],
  },
  twitter: { card: 'summary_large_image', images: ['/images/rockart-landscape.png'] },
}

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#eddcae' },
    { media: '(prefers-color-scheme: dark)', color: '#36281a' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${marcellus.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <I18nProvider>{children}</I18nProvider>
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
        <Script id="google-analytics" strategy="afterInteractive">{`
          (function () {
            if (location.hostname !== 'inyibiba.qwabi.co.za') return;
            window.dataLayer = window.dataLayer || [];
            window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
            gtag('js', new Date());
            gtag('config', 'G-ZL6564HKED');

            var script = document.createElement('script');
            script.async = true;
            script.src = 'https://www.googletagmanager.com/gtag/js?id=G-ZL6564HKED';
            document.head.appendChild(script);
          })();
        `}</Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({"@context": "https://schema.org", "@type": "Organization", "@id": "https://inyibiba.qwabi.co.za/#organisation", "name": "Inyibiba Yenkolo", "url": "https://inyibiba.qwabi.co.za", "logo": "https://inyibiba.qwabi.co.za/images/logo-color.png", "description": "A rural cultural initiative for Bantu peoples in South Africa.", "areaServed": "Eastern Cape, South Africa"}),
          }}
        />
      </body>
    </html>
  )
}
