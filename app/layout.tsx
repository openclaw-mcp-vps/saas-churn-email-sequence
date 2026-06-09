import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ChurnGuard — Automated Win-Back Emails for Churned Users',
  description: 'Trigger personalized email sequences when users cancel. Win back churned customers with automated offers and discount codes. $19/mo.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="38114e4b-c79d-477a-b4a2-c3612885471e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
