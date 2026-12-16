import { Inter } from 'next/font/google'
import './(frontend)/globals.css'
import NotFoundContent from './(frontend)/not-found'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export default function RootNotFound() {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-background font-sans text-ink antialiased">
        <NotFoundContent />
      </body>
    </html>
  )
}
