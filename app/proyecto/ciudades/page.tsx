import GridContainer from '@/components/GridContainer'
import CityCard from '@/components/CityCard'
import PageHeader from '@/components/PageHeader'

const ciudades = [
  { 
    id: 'medellin', 
    nombre: 'Medellín', 
    imagen: 'https://t4.ftcdn.net/jpg/06/45/11/43/360_F_645114310_7oD7eWitOgAUJaq4fQJQGAkf35GAHuS4.jpg' 
  },
  { 
    id: 'bogota', 
    nombre: 'Bogotá', 
    imagen: 'https://media.istockphoto.com/id/929353820/es/foto/hombre-m%C3%A1s-alto-del-bd-bacat%C3%A1-de-bogot%C3%A1-colombia-vista-de-%C3%A1ngulo-alto-de-la-capital-del-sur.jpg?s=612x612&w=0&k=20&c=YuVXJHFpxr7rPd6YGZcIjhe-4V3ov1NQ-XzsXh2DCMQ=' 
  },
  { 
    id: 'cali', 
    nombre: 'Cali', 
    imagen: 'https://www.elespectador.com/resizer/v2/5O2BTJJAOFC7FBJ5D4KKL2WKGQ.jpg?auth=37e192b873060a000b6373467f9c1d538313a6ce039d59b15c7a283e290932a7&width=920&height=613&smart=true&quality=60' 
  },
  { 
    id: 'cartagena', 
    nombre: 'Cartagena', 
    imagen: 'https://media.istockphoto.com/id/466497932/es/foto/torre-del-reloj-de-puerta.jpg?s=612x612&w=0&k=20&c=iDG3eUSoQHWvWFwwDmGlWOK0o0KFZ_Xfnw7tR9UdinI=' 
  },
  { 
    id: 'bucaramanga', 
    nombre: 'Bucaramanga', 
    imagen: 'https://www.shutterstock.com/image-photo/bucaramanga-santander-parque-garcia-rovira-600nw-2517382417.jpg' 
  },
  { 
    id: 'pereira', 
    nombre: 'Pereira', 
    imagen: 'https://colombia.travel/sites/default/files/styles/imagen_650x450_escala_y_recorte/public/destino/102_Pereira__Viaducto_-2_Retocada%20Foto%20Andr%C3%A9s%20Romero%20%281%29%20%281%29.jpg?itok=lJl534E7' 
  }
]

export default function CiudadesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
      <PageHeader />
      
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-extrabold text-white mb-4">
            Ciudades de Colombia
          </h2>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto">
            Descubre la belleza y diversidad de estas maravillosas ciudades colombianas
          </p>
        </div>
        
        <GridContainer>
          {ciudades.map((ciudad) => (
            <CityCard 
              key={ciudad.id}
              nombre={ciudad.nombre}
              imagen={ciudad.imagen}
              id={ciudad.id}
            />
          ))}
        </GridContainer>
      </div>
    </div>
  )
}