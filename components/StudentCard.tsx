export default function StudentCard() {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-md max-w-md mx-auto p-6">
      {/* Foto de perfil */}
      <div className="flex justify-center mb-6">
        <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-md">
          <img
            src="/img/yo.png" 
            alt="Foto de Geralding"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Contenido */}
      <div className="text-center">
        <h1 className="text-xl font-semibold text-gray-800 mb-2">
          Geralding Zapata Catro
        </h1>
        
        <p className="text-blue-600 font-medium text-sm mb-4">
          Técnico en Programación de Software
        </p>

        <p className="text-gray-600 text-sm leading-relaxed mb-4">
          Estudiante SENA apasionada por el diseño web y desarrollo con React y Node.js
        </p>

        <div className="text-xs text-gray-500">
          SENA CTMA • Web React 2025-4
        </div>
      </div>
    </div>
  )
}