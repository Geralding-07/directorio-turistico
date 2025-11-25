// app/contacto/page.tsx
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import PageHeader from '@/components/PageHeader'
import SectionTitle from '@/components/SectionTitle'

export default function ContactoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <PageHeader />
      
      <div className="relative max-w-7xl mx-auto p-6">
        {/* Elementos decorativos de fondo */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute top-0 right-0 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000"></div>
        
        <div className="relative z-10">
          <SectionTitle className="text-white text-center mb-16">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-pink-400">
              Contáctanos
            </span>
          </SectionTitle>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
           
            <div className="space-y-8">
              <Card className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl">
                <CardContent className="p-8 text-white">
                  <h3 className="text-2xl font-bold mb-6">Información de Contacto</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold">Ubicación</p>
                        <p className="text-white/80">SENA Regional</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold">Teléfono</p>
                        <p className="text-white/80">+57 1 123 4567</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold">Email</p>
                        <p className="text-white/80">info@sena.edu.co</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Imagen decorativa */}
              <div className="relative group">
                <img 
                  src="/img/conctato.png" 
                  alt="Innovación SENA"
                  className="rounded-2xl shadow-2xl w-full h-64 object-cover transform group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-600/50 to-transparent rounded-2xl"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-sm font-semibold">Innovación y Tecnología</p>
                  <p className="text-xs">SENA 2024</p>
                </div>
              </div>
            </div>

            {/* Formulario de contacto */}
            <Card className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-white mb-6">Envíanos un Mensaje</h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="text-sm font-medium text-white/90 block mb-2">
                      Nombre completo
                    </label>
                    <Input 
                      type="text" 
                      placeholder="Ingresa tu nombre completo"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:bg-white/20 transition duration-200"
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-white/90 block mb-2">
                      Correo electrónico
                    </label>
                    <Input 
                      type="email" 
                      placeholder="ejemplo@correo.com"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:bg-white/20 transition duration-200"
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-white/90 block mb-2">
                      Mensaje
                    </label>
                    <Textarea 
                      placeholder="Escribe tu mensaje o consulta aquí..." 
                      className="min-h-[120px] bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:bg-white/20 transition duration-200"
                    />
                  </div>
                  
                  <div className="flex gap-4 pt-4">
                    <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0 transition duration-200 transform hover:scale-105">
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                      Enviar Mensaje
                    </Button>
                    <Button variant="outline" asChild className="border-white/30 text-white hover:bg-white/20">
                      <a href="/proyecto">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Volver al Proyecto
                      </a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Footer */}
          <div className="mt-16 text-center">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <p className="text-white/80 text-sm">
                Proyecto académico desarrollado por geralding zapata 2025
              </p>
              <p className="text-white/60 text-xs mt-2">
                Innovando con tecnología y diseño moderno
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}