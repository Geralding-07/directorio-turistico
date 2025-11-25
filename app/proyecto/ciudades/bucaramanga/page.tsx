import Link from 'next/link'
import { Button } from '@/components/ui/button'
import PageHeader from '@/components/PageHeader'

export default function BucaramangaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <PageHeader />
      
      <div className="max-w-6xl mx-auto p-6">
        {/* Header de la ciudad - IDÉNTICO al de Bogotá */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-4 mb-6">
            <div className="w-3 h-12 bg-gradient-to-b from-red-500 to-yellow-400 rounded-full"></div>
            <h1 className="text-5xl font-bold text-slate-800">Bucaramanga</h1>
          </div>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            La Ciudad Bonita • Capital de Santander
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Columna principal - MISMA ESTRUCTURA que Bogotá */}
          <div className="lg:col-span-2 space-y-8">
            {/* Imagen destacada - MISMO ESTILO */}
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="/img/bucaramanga.png" 
                alt="Bucaramanga"
                className="w-full h-80 object-cover"
              />
            </div>

            {/* Información principal - MISMA TARJETA */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200">
              <h2 className="text-3xl font-bold text-slate-800 mb-6">Sobre Bucaramanga</h2>
              <p className="text-slate-700 text-lg leading-relaxed mb-6">
                Bucaramanga, conocida como "La Ciudad Bonita", es la capital del departamento de Santander. 
                Se destaca por su agradable clima, numerosos parques y la calidez de su gente. Es un importante 
                centro económico y cultural del nororiente colombiano.
              </p>

              {/* Stats - MISMO GRID Y COLORES que Bogotá */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-xl border border-blue-100">
                  <div className="text-2xl font-bold text-blue-600">600K</div>
                  <div className="text-sm text-slate-600">Habitantes</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-xl border border-green-100">
                  <div className="text-2xl font-bold text-green-600">959m</div>
                  <div className="text-sm text-slate-600">Altitud</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-xl border border-yellow-100">
                  <div className="text-2xl font-bold text-yellow-600">1622</div>
                  <div className="text-sm text-slate-600">Fundación</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-xl border border-purple-100">
                  <div className="text-2xl font-bold text-purple-600">22°C</div>
                  <div className="text-sm text-slate-600">Temperatura</div>
                </div>
              </div>
            </div>

            {/* Atractivos turísticos - MISMA ESTRUCTURA */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200">
              <h2 className="text-3xl font-bold text-slate-800 mb-6">Atractivos Turísticos</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  "Parque del Agua - Fuentes danzantes y shows de agua",
                  "Mesa de Ruitoque - Mirador natural con vista panorámica", 
                  "Parque San Pío - Área recreativa y gastronómica",
                  "Catedral de la Sagrada Familia - Arquitectura neogótica",
                  "Centro Cultural del Oriente - Exposiciones y eventos",
                  "Parque de los Niños - Espacio familiar y recreativo",
                  "Mirador de la Virgen - Vista de la ciudad iluminada",
                  "Quebrada la Iglesia - Sendero ecológico y natural"
                ].map((atractivo, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-slate-700">{atractivo}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar - EXACTAMENTE IGUAL que Bogotá */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200">
              <h3 className="text-xl font-bold text-slate-800 mb-4">Información Útil</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-slate-700">Mejor época para visitar</h4>
                  <p className="text-slate-600">Todo el año (clima estable)</p>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-700">Idioma</h4>
                  <p className="text-slate-600">Español</p>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-700">Moneda</h4>
                  <p className="text-slate-600">Peso Colombiano (COP)</p>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-700">Aeropuerto</h4>
                  <p className="text-slate-600">Palonegro (BGA)</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200">
              <h3 className="text-xl font-bold text-slate-800 mb-4">Gastronomía Típica</h3>
              <div className="space-y-2">
                {['Cabro con Pepitoria', 'Arepa Santandereana', 'Mute Santandereano', 'Hormigas Culonas'].map((plato, index) => (
                  <div key={index} className="text-slate-700 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></div>
                    {plato}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200">
              <h3 className="text-xl font-bold text-slate-800 mb-4">Datos Curiosos</h3>
              <div className="space-y-3 text-slate-700">
                <div className="flex items-start gap-2">
                  <span className="text-red-500">•</span>
                  <span>Conocida como "La Ciudad de los Parques"</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-red-500">•</span>
                  <span>Capital de la provincia de Soto</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-red-500">•</span>
                  <span>Importante centro educativo y universitario</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navegación - EXACTAMENTE IGUAL */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
          <Link href="/proyecto/ciudades">
            <Button className="bg-slate-800 hover:bg-slate-900 text-white px-8 py-3 rounded-xl font-medium transition-all duration-300">
              ← Volver a Ciudades
            </Button>
          </Link>
          <Link href="/proyecto">
            <Button variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-100 px-8 py-3 rounded-xl font-medium transition-all duration-300">
              Proyecto Principal
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
