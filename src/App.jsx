import { useState } from 'react'
import { useDocumentos } from './hooks/useDocumentos'
import DocumentoForm from './components/DocumentoForm'
import DocumentoList from './components/DocumentoList'
import './App.css'

function App() {
  const [busqueda, setBusqueda] = useState('')
  const [tipo, setTipo] = useState('')
  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  const [documentoEditado, setDocumentoEditado] = useState(null)

  const {
    documentos,
    cargando,
    error,
    crearDocumento,
    editarDocumento,
    eliminarDocumento
  } = useDocumentos()

  const documentosFiltrados = documentos.filter(documento =>
    documento.titulo.toLowerCase().includes(busqueda.toLowerCase()) &&
    (tipo === '' || documento.tipo === tipo)
  )

  function abrirFormulario() {
    setDocumentoEditado(null)
    setMostrarFormulario(true)
  }

  function seleccionarDocumento(documento) {
    setDocumentoEditado(documento)
    setMostrarFormulario(true)
  }

  function cerrarFormulario() {
    setMostrarFormulario(false)
    setDocumentoEditado(null)
  }

  async function guardarDocumento(documento) {
    const resultado = documentoEditado
      ? await editarDocumento(documentoEditado.id, documento)
      : await crearDocumento(documento)

    if (resultado) cerrarFormulario()
  }

  return (
    <div className="app">
      <header className="encabezado">
        <h1>Gestor Documental</h1>
        <p>Escuela Básica G-733 Chorombo Bajo</p>
        <span>María Pinto</span>
      </header>

      <main className="contenido">
        <section className="bienvenida">
          <h2>Gestión de documentos institucionales</h2>
          <p>Administra y consulta la documentación del establecimiento.</p>

          <button className="btn-nuevo" onClick={abrirFormulario}>
            + Nuevo documento
          </button>
        </section>

        <section className="resumen">
          <h3>Total de documentos: {documentos.length}</h3>
        </section>

        <section className="filtros">
          <label htmlFor="busqueda">Buscar documento</label>
          <input
            id="busqueda"
            type="search"
            placeholder="Buscar por título..."
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
          />

          <label htmlFor="tipo">Tipo de documento</label>
          <select
            id="tipo"
            value={tipo}
            onChange={e => setTipo(e.target.value)}
          >
            <option value="">Todos los documentos</option>
            <option value="Memo">Memos</option>
            <option value="Oficio">Oficios</option>
            <option value="Citación">Citaciones de apoderados</option>
            <option value="Acuerdo">Acuerdos de apoderados</option>
            <option value="Reunión">Reuniones comunales</option>
            <option value="Permiso">Permisos administrativos</option>
          </select>
        </section>

        {error && <p className="error" role="alert">{error}</p>}

        {mostrarFormulario && (
          <DocumentoForm
            key={documentoEditado?.id || 'nuevo'}
            documento={documentoEditado}
            onGuardar={guardarDocumento}
            onCancelar={cerrarFormulario}
          />
        )}

        {cargando ? (
          <p>Cargando documentos...</p>
        ) : (
          <DocumentoList
            documentos={documentosFiltrados}
            onEditar={seleccionarDocumento}
            onEliminar={eliminarDocumento}
          />
        )}
      </main>

      <footer>
        <p>Escuela Básica G-733 Chorombo Bajo | 2026</p>
      </footer>
    </div>
  )
}

export default App