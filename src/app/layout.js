import '@fontsource-variable/inter'
import './globals.css'
import { themeScript } from '@/lib/themeScript'
import StoreProvider from '@/store/StoreProvider'

export const metadata = {
  title: 'Relay | Chat',
  description: 'Relay: an accessible, responsive chat interface with conversations, typing indicators, emoji and simulated replies.',
  icons: { icon: '/favicon.svg' },
}

export const viewport = {
  themeColor: '#0e7490',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript('relay:theme') }} />
      </head>
      <body>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  )
}
