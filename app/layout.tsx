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
  title: 'Inyibiba Yenkolo — South African Rural Cultural Initiative',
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
  },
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
      </body>
    </html>
  )
}
