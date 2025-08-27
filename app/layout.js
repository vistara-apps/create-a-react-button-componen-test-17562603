import './globals.css'

export const metadata = {
  title: 'React Button Component',
  description: 'A customizable React button component with multiple variants',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
