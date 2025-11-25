import Link from 'next/link'
import { Button } from '@/components/ui/button'
import StudentCard from '@/components/StudentCard'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center p-8">
      <div className="max-w-2xl w-full">
        <StudentCard />
        
        <div className="mt-8 text-center space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-700 mb-2">
              Proyecto: Directorio Turístico Interactivo
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              Desarrollo con Next.js, TailwindCSS y shadcn/ui
            </p>
          </div>
          
          <Link href="/proyecto">
            <Button className="bg-blue-600 hover:bg-blue-700">
              Ver Proyecto Académico
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}