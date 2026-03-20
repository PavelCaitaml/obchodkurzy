export const metadata = {
  title: 'CRM Systém',
  description: 'CRM systém pro obchodní tým',
}

export default function RootLayout({ children }) {
  return (
    <html lang="cs">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
