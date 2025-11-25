import Link from 'next/link'
import { Button } from '@/components/ui/button'
import PageHeader from '@/components/PageHeader'

export default function CaliPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <PageHeader />
      
      <div className="max-w-6xl mx-auto p-6">
        {/* Header de la ciudad - IDÉNTICO al de Bogotá */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-4 mb-6">
            <div className="w-3 h-12 bg-gradient-to-b from-red-500 to-yellow-400 rounded-full"></div>
            <h1 className="text-5xl font-bold text-slate-800">Cali</h1>
          </div>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Capital Mundial de la Salsa • La Sucursal del Cielo
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Columna principal - MISMA ESTRUCTURA que Bogotá */}
          <div className="lg:col-span-2 space-y-8">
            {/* Imagen destacada - MISMO ESTILO */}
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="/img/cali.png" 
                alt="Cali"
                className="w-full h-80 object-cover"
              />
            </div>

            {/* Información principal - MISMA TARJETA */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200">
              <h2 className="text-3xl font-bold text-slate-800 mb-6">Sobre Cali</h2>
              <p className="text-slate-700 text-lg leading-relaxed mb-6">
                Cali, oficialmente Santiago de Cali, es la capital del departamento del Valle del Cauca. 
                Conocida como la "Capital Mundial de la Salsa" y "La Sucursal del Cielo", es famosa por 
                su vibrante vida nocturna, su pasión por el baile y su gente alegre y acogedora.
              </p>

              {/* Stats - MISMO GRID Y COLORES que Bogotá */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-xl border border-blue-100">
                  <div className="text-2xl font-bold text-blue-600">2.2M</div>
                  <div className="text-sm text-slate-600">Habitantes</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-xl border border-green-100">
                  <div className="text-2xl font-bold text-green-600">995m</div>
                  <div className="text-sm text-slate-600">Altitud</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-xl border border-yellow-100">
                  <div className="text-2xl font-bold text-yellow-600">1536</div>
                  <div className="text-sm text-slate-600">Fundación</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-xl border border-purple-100">
                  <div className="text-2xl font-bold text-purple-600">24°C</div>
                  <div className="text-sm text-slate-600">Temperatura</div>
                </div>
              </div>
            </div>

            {/* Atractivos turísticos - MISMA ESTRUCTURA */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200">
              <h2 className="text-3xl font-bold text-slate-800 mb-6">Atractivos Turísticos</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  "Monumento Cristo Rey - Mirador con vista panorámica de la ciudad",
                  "Zoológico de Cali - Uno de los mejores zoológicos de Suramérica",
                  "Plaza de Cayzedo - Corazón histórico y cultural de Cali",
                  "Loma de la Cruz - Vista espectacular al atardecer",
                  "Museo La Tertulia - Arte moderno y contemporáneo",
                  "San Antonio - Barrio bohemio con arquitectura colonial",
                  "Avenida Sexta - Zona de rumba y vida nocturna",
                  "Río Pance - Balnearios naturales y ecoturismo"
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
                  <p className="text-slate-600">Todo el año (clima tropical)</p>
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
                  <p className="text-slate-600">Alfonso Bonilla (CLO)</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200">
              <h3 className="text-xl font-bold text-slate-800 mb-4">Gastronomía Típica</h3>
              <div className="space-y-2">
                {['Sancocho de Gallina', 'Chontaduro con Sal', 'Aborrajados', 'Champús'].map((plato, index) => (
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
                  <span>Capital mundial de la salsa</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-red-500">•</span>
                  <span>Feria de Cali (diciembre) atrae turistas mundialmente</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-red-500">•</span>
                  <span>Ciudad deportiva con importantes escuelas de baile</span>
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