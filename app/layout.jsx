import './globals.css'

export const metadata = {
  title: 'EduBroadcast — Content Broadcasting System',
  description: 'Educational content upload, approval, and live broadcasting platform',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {children}
      </body>
    </html>
  )
}
