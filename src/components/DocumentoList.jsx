export default function DocumentoList({
  documentos,
  onEditar,
  onEliminar
}) {
  if (documentos.length === 0) {
    return (
      <p className="sin-resultados">
        No se encontraron documentos.
      </p>
    )
  }

  return (
    <section className="listado">
      <h2>Documentos registrados</h2>

      <div className="tabla-contenedor">
        <table>
          <thead>
            <tr>
              <th>Título</th>
              <th>Tipo</th>
              <th>Fecha</th>
              <th>Descripción</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {documentos.map(documento => (
              <tr key={documento.id}>
                <td>{documento.titulo}</td>
                <td>{documento.tipo}</td>
                <td>{documento.fecha}</td>
                <td>{documento.descripcion}</td>

                <td className="acciones">
                  <button
                    className="btn-editar"
                    onClick={() => onEditar(documento)}
                  >
                    Editar
                  </button>

                  <button
                    className="btn-eliminar"
                    onClick={() => {
                      if (window.confirm(
                        '¿Deseas eliminar este documento?'
                      )) {
                        onEliminar(documento.id)
                      }
                    }}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}