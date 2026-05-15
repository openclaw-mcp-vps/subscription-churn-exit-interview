import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ChurnExit — Automated Exit Interviews for Cancelled Subscriptions',
  description: 'Automatically trigger smart exit interview surveys when subscriptions are cancelled. Understand churn reasons and win back customers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="68e3ee5d-ac63-410a-92f0-926dfb7f0563"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
