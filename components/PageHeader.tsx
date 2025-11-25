import Link from 'next/link'

export default function PageHeader() {
  return (
    <header className="relative bg-gradient-to-r from-blue-600/90 via-purple-600/90 to-pink-600/90 backdrop-blur-xl text-white p-6 shadow-2xl border-b border-white/20">
      {/* Efecto de partículas en el fondo */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/30 rounded-full animate-pulse"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-white/40 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-1/4 left-1/2 w-3 h-3 bg-white/20 rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Logo y título */}
          <div className="text-center lg:text-left">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              Directorio Turístico
            </h1>
            <p className="text-blue-100 text-sm mt-1 flex items-center justify-center lg:justify-start">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
              Geralding SENA - Web React 2025-4
            </p>
          </div>

          {/* Navegación moderna */}
          <nav className="flex justify-center lg:justify-end gap-6">
            <Link 
              href="/" 
              className="group relative px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm border border-white/10 hover:border-white/30"
            >
              <span className="flex items-center gap-2 text-sm font-medium">
                <svg className="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Inicio Estudiante
              </span>
              <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-white group-hover:w-4/5 group-hover:left-1/10 transition-all duration-300"></div>
            </Link>
            
            <Link 
              href="/proyecto" 
              className="group relative px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm border border-white/10 hover:border-white/30"
            >
              <span className="flex items-center gap-2 text-sm font-medium">
                <svg className="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                Proyecto
              </span>
              <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-white group-hover:w-4/5 group-hover:left-1/10 transition-all duration-300"></div>
            </Link>
          </nav>
        </div>

        {/* Línea decorativa */}
        <div className="mt-4 pt-4 border-t border-white/10">
          <p className="text-center text-blue-100/80 text-xs">
            Proyecto Académico • Centro de Tecnología de la Manufactura Avanzada
          </p>
        </div>
      </div>
    </header>
  )
}