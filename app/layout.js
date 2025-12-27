export const metadata = {
  title: 'Coming Soon - ByteTronic Tech Inc.',
  description: 'ByteTronic Tech Inc. - Innovating Tomorrow, Today. We are launching soon!',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#ffffff" />
      </head>
      <body>{children}</body>
    </html>
  )
}
