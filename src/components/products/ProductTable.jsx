import { money } from '../../data/seed'
export default function ProductTable({ products, onEdit, onDelete }) {
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>Producto</th>
            <th>Categoría</th>
            <th>Cupos</th>
            <th>Precio</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {products.map((x) => (
            <tr key={x.id}>
              <td>{x.name}</td>
              <td>{x.category}</td>
              <td>{x.stock}</td>
              <td>{money(x.price)}</td>
              <td className="inline-actions">
                <button
                  className="btn btn-small btn-outline"
                  onClick={() => onEdit(x)}
                >
                  Editar
                </button>
                <button
                  className="btn btn-small btn-danger"
                  onClick={() => onDelete(x)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
