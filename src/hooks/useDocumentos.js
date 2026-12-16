import { useState, useEffect } from 'react'
import { documentosApi } from '../services/documentosApi'

export function useDocumentos() {
  const [documentos, setDocumentos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    documentosApi.listar()
      .then(setDocumentos)
      .catch(() => setError('Error al cargar los documentos.'))
      .finally(() => setCargando(false))
  }, [])

  async function crearDocumento(documento) {
    setError('')
    try {
      const nuevo = await documentosApi.crear(documento)
      setDocumentos(prev => [...prev, nuevo])
      return true
    } catch {
      setError('Error al crear el documento.')
      return false
    }
  }

  async function editarDocumento(id, documento) {
    setError('')
    try {
      const actualizado = await documentosApi.actualizar(id, documento)
      setDocumentos(prev =>
        prev.map(item => item.id === id ? actualizado : item)
      )
      return true
    } catch {
      setError('Error al actualizar el documento.')
      return false
    }
  }

  async function eliminarDocumento(id) {
    setError('')
    try {
      await documentosApi.eliminar(id)
      setDocumentos(prev => prev.filter(item => item.id !== id))
      return true
    } catch {
      setError('Error al eliminar el documento.')
      return false
    }
  }

  return {
    documentos,
    cargando,
    error,
    crearDocumento,
    editarDocumento,
    eliminarDocumento
  }
}