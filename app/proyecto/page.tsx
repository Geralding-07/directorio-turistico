import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import PageHeader from '@/components/PageHeader'

export default function ProyectoPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader />
      
      <div className="max-w-4xl mx-auto p-8">
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Directorio Turístico Interactivo</CardTitle>
            <CardDescription>
              Proyecto Académico - Geralding SENA - Web React 2025-4
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              Aplicación web desarrollada con Next.js (App Router), TailwindCSS, 
              componentes propios y componentes de shadcn/ui.
            </p>
            <p className="text-gray-600 mb-6">
              Incluye rutas estáticas, rutas dinámicas, páginas personalizadas por 
              ciudad y estilos diferenciados para cada destino turístico.
            </p>
            
            <div className="flex gap-4 mt-6">
              <Link href="/proyecto/ciudades">
                <Button>Explorar Ciudades</Button>
              </Link>
              <Link href="/proyecto/contacto">
                <Button variant="outline">Formulario de Contacto</Button>
              </Link>
              <Link href="/">
                <Button variant="ghost">Volver al Inicio</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}