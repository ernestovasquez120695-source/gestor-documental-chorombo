const STORAGE_KEY = 'chorombo_documentos'

const documentosIniciales = [
  {
    id: 1,
    titulo: 'Memo institucional N° 001',
    tipo: 'Memo',
    fecha: '2026-12-01',
    descripcion: 'Información interna del establecimiento.'
  },
  {
    id: 2,
    titulo: 'Oficio a Municipalidad',
    tipo: 'Oficio',
    fecha: '2026-12-03',
    descripcion: 'Solicitud de apoyo institucional.'
  },
  {
    id: 3,
    titulo: 'Citación de apoderados',
    tipo: 'Citación',
    fecha: '2026-12-05',
    descripcion: 'Reunión informativa con apoderados.'
  }
]

function obtenerDatos() {
  const datos = localStorage.getItem(STORAGE_KEY)
  return datos ? JSON.parse(datos) : documentosIniciales
}

function guardarDatos(documentos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(documentos))
}

export const documentosApi = {
  async listar() {
    return obtenerDatos()
  },

  async crear(documento) {
    const documentos = obtenerDatos()
    const nuevo = {
      ...documento,
      id: Date.now()
    }

    guardarDatos([...documentos, nuevo])
    return nuevo
  },

  async actualizar(id, documento) {
    const documentos = obtenerDatos()
    const actualizados = documentos.map(item =>
      item.id === id ? { ...item, ...documento, id } : item
    )

    guardarDatos(actualizados)
    return actualizados.find(item => item.id === id)
  },

  async eliminar(id) {
    const documentos = obtenerDatos()
    guardarDatos(documentos.filter(item => item.id !== id))
    return true
  }
}