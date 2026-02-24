import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'henry-pto — PTO & Leave Tracker for Small Teams',
  description: 'Simple PTO and leave management for small teams. $9/mo flat rate. No per-seat pricing.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen" style={{ backgroundColor: '#0d1117', color: '#e6edf3' }}>
        {children}
      </body>
    </html>
  )
}
