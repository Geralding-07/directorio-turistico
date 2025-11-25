// app/layout.tsx
import type { Metadata } from 'next'
import './globals.css'  // ← ESTO CARGA TODOS LOS ESTILOS GLOBALES

export const metadata: Metadata = {
  title: 'GERAL SENA - Proyecto Académico',
  description: 'Proyecto académico desarrollado por Nicolás SENA - Web React 2024',
  keywords: 'SENA, React, Next.js, proyecto académico',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <head>
        {/* Fuentes de Google */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" 
          rel="stylesheet" 
        />
        
        {/* Favicon y meta tags adicionales */}
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#2563eb" />
      </head>
      <body className="min-h-screen bg-gray-50">
        {/* Estructura global que aplica a TODAS las páginas */}
        <div className="flex flex-col min-h-screen">
          {/* Header global podría ir aquí */}
          <main className="flex-1">
            {children}
          </main>
          
          {/* Footer global podría ir aquí */}
        </div>
      </body>
    </html>
  )
}