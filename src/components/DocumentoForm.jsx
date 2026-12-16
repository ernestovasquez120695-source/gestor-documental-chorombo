import { useState } from 'react'

export default function DocumentoForm({
  documento,
  onGuardar,
  onCancelar
}) {
  const [formulario, setFormulario] = useState(
    documento || {
      titulo: '',
      tipo: '',
      fecha: '',
      descripcion: ''
    }
  )

  const [guardando, setGuardando] = useState(false)

  function manejarCambio(e) {
    const { name, value } = e.target
    setFormulario(prev => ({ ...prev, [name]: value }))
  }

  async function manejarEnvio(e) {
    e.preventDefault()

    if (!formulario.titulo.trim()) return

    setGuardando(true)

    try {
      await onGuardar(formulario)
    } finally {
      setGuardando(false)
    }
  }

  return (
    <form className="formulario" onSubmit={manejarEnvio}>
      <h2>
        {documento ? 'Editar documento' : 'Nuevo documento'}
      </h2>

      <label htmlFor="titulo">Título del documento</label>
      <input
        id="titulo"
        name="titulo"
        value={formulario.titulo}
        onChange={manejarCambio}
        required
      />

      <label htmlFor="tipoDocumento">Tipo de documento</label>
      <select
        id="tipoDocumento"
        name="tipo"
        value={formulario.tipo}
        onChange={manejarCambio}
        required
      >
        <option value="">Seleccionar tipo</option>
        <option value="Memo">Memo</option>
        <option value="Oficio">Oficio</option>
        <option value="Citación">Citación de apoderados</option>
        <option value="Acuerdo">Acuerdo de apoderados</option>
        <option value="Reunión">Reunión comunal</option>
        <option value="Permiso">Permiso administrativo</option>
      </select>

      <label htmlFor="fecha">Fecha del documento</label>
      <input
        id="fecha"
        type="date"
        name="fecha"
        value={formulario.fecha}
        onChange={manejarCambio}
        required
      />

      <label htmlFor="descripcion">Descripción</label>
      <textarea
        id="descripcion"
        name="descripcion"
        value={formulario.descripcion}
        onChange={manejarCambio}
        rows="4"
        required
      />

      <div className="acciones">
        <button type="submit" disabled={guardando}>
          {guardando ? 'Guardando...' : 'Guardar documento'}
        </button>

        <button type="button" onClick={onCancelar}>
          Cancelar
        </button>
      </div>
    </form>
  )
}