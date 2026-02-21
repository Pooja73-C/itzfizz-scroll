import './globals.css'

export const metadata = {
  title: 'ITZFIZZ - Premium Scroll Hero',
  description: 'Immersive scroll-based hero animation',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
