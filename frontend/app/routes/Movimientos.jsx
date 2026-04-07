import { useState, useEffect } from "react";
import { httpRequest } from "../lib/api/httpClient";
import { API_ENDPOINTS } from "../lib/config/api.config";
import "../styles/movimientos.css";

export default function Movimientos() {
  const [movimientos, setMovimientos] = useState([]);
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    productoId: "",
    tipo: "entrada",
    cantidad: 0,
    origen: "",
    nota: "",
    usuario: "admin@demo.com",
    referencia: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const [movRes, prodRes] = await Promise.all([
      httpRequest("/api/movimientos"),
      httpRequest("/api/sales/products"),
    ]);
    if (movRes.data) setMovimientos(movRes.data);
    if (prodRes.products) setProductos(prodRes.products);
    setLoading(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: name === "productoId" || name === "cantidad" ? Number(value) : value 
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      // Update
      const response = await httpRequest(`/api/movimientos/${editingId}`, {
        method: "PUT",
        body: JSON.stringify(formData),
      });
      if (response.data) {
        setMovimientos(movimientos.map(m => m.id === editingId ? response.data : m));
        alert("✅ Movimiento actualizado");
      }
      setEditingId(null);
    } else {
      // Create
      const response = await httpRequest("/api/movimientos", {
        method: "POST",
        body: JSON.stringify(formData),
      });
      if (response.data) {
        setMovimientos([...movimientos, response.data]);
        alert("✅ Movimiento registrado");
      }
    }
    resetForm();
    loadData();
  };

  const handleEdit = (movimiento) => {
    setFormData({
      productoId: movimiento.productoId,
      tipo: movimiento.tipo,
      cantidad: movimiento.cantidad,
      origen: movimiento.origen,
      nota: movimiento.nota,
      usuario: movimiento.usuario,
      referencia: movimiento.referencia,
    });
    setEditingId(movimiento.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (confirm("¿Confirmar eliminación?")) {
      const response = await httpRequest(`/api/movimientos/${id}`, {
        method: "DELETE",
      });
      if (response.data) {
        setMovimientos(movimientos.filter(m => m.id !== id));
        alert("✅ Movimiento eliminado");
      }
    }
  };

  const resetForm = () => {
    setFormData({ productoId: "", tipo: "entrada", cantidad: 0, origen: "", nota: "", usuario: "admin@demo.com", referencia: "" });
    setShowForm(false);
    setEditingId(null);
  };

  const getProductoNombre = (id) => {
    const prod = productos.find(p => p.id === id);
    return prod ? prod.nombre : `Producto #${id}`;
  };

  const getTipoColor = (tipo) => {
    const tipos = {
      entrada: "🟢 Entrada",
      salida: "🔴 Salida",
      ajuste: "🟡 Ajuste",
      transferencia: "🔵 Transferencia",
    };
    return tipos[tipo] || tipo;
  };

  return (
    <div className="movimientos-container">
      <div className="movimientos-header">
        <h1>📋 Historial de Movimientos</h1>
        <button className="btn-primary" onClick={() => { setShowForm(!showForm); if (showForm) resetForm(); }}>
          {showForm ? "❌ Cancelar" : "➕ Registrar Movimiento"}
        </button>
      </div>

      {showForm && (
        <div className="movimiento-form">
          <h2>{editingId ? "✏️ Editar Movimiento" : "➕ Registrar Movimiento"}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <select
                name="productoId"
                value={formData.productoId}
                onChange={handleInputChange}
                required
              >
                <option value="">-- Selecciona un producto --</option>
                {productos.map(prod => (
                  <option key={prod.id} value={prod.id}>
                    {prod.nombre} (Stock: {prod.stock})
                  </option>
                ))}
              </select>
              <select name="tipo" value={formData.tipo} onChange={handleInputChange}>
                <option value="entrada">Entrada (Compra)</option>
                <option value="salida">Salida (Venta)</option>
                <option value="ajuste">Ajuste (Daño/Merma)</option>
                <option value="transferencia">Transferencia</option>
              </select>
            </div>
            <div className="form-row">
              <input
                type="number"
                name="cantidad"
                placeholder="Cantidad"
                value={formData.cantidad}
                onChange={handleInputChange}
                required
              />
              <input
                type="text"
                name="origen"
                placeholder="Origen (ej: Proveedor, Venta, Almacén)"
                value={formData.origen}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-row">
              <input
                type="text"
                name="referencia"
                placeholder="Referencia (ej: PO-001, ORD-001)"
                value={formData.referencia}
                onChange={handleInputChange}
                required
              />
              <input
                type="text"
                name="usuario"
                placeholder="Usuario"
                value={formData.usuario}
                onChange={handleInputChange}
              />
            </div>
            <div className="form-row-full">
              <textarea
                name="nota"
                placeholder="Nota adicional"
                value={formData.nota}
                onChange={handleInputChange}
                rows="2"
              />
            </div>
            <div className="form-buttons">
              <button type="submit" className="btn-save">
                {editingId ? "💾 Actualizar" : "➕ Registrar"}
              </button>
              <button type="button" className="btn-cancel" onClick={resetForm}>
                ❌ Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="loading">⏳ Cargando...</div>
      ) : (
        <div className="movimientos-table-wrapper">
          <table className="movimientos-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Producto</th>
                <th>Tipo</th>
                <th>Cantidad</th>
                <th>Origen</th>
                <th>Fecha</th>
                <th>Referencia</th>
                <th>Usuario</th>
                <th>Nota</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {movimientos.map((mov) => (
                <tr key={mov.id} className={`tipo-${mov.tipo}`}>
                  <td className="id-cell">{mov.id}</td>
                  <td className="producto-cell">{getProductoNombre(mov.productoId)}</td>
                  <td className="tipo-badge">{getTipoColor(mov.tipo)}</td>
                  <td className={`cantidad-cell ${mov.cantidad > 0 ? "positivo" : "negativo"}`}>
                    {mov.cantidad > 0 ? "+" : ""}{mov.cantidad}
                  </td>
                  <td className="origen-cell">{mov.origen}</td>
                  <td className="fecha-cell">{mov.fecha}</td>
                  <td className="referencia-badge">{mov.referencia}</td>
                  <td className="usuario-cell">{mov.usuario}</td>
                  <td className="nota-cell" title={mov.nota}>{mov.nota}</td>
                  <td className="acciones-cell">
                    <button className="btn-edit" onClick={() => handleEdit(mov)} title="Editar">
                      ✏️
                    </button>
                    <button className="btn-delete" onClick={() => handleDelete(mov.id)} title="Eliminar">
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="stats-divider">
        <p>📊 Total de movimientos: <strong>{movimientos.length}</strong></p>
        <p>🟢 Entradas: <strong>{movimientos.filter(m => m.tipo === "entrada").length}</strong></p>
        <p>🔴 Salidas: <strong>{movimientos.filter(m => m.tipo === "salida").length}</strong></p>
        <p>🟡 Ajustes: <strong>{movimientos.filter(m => m.tipo === "ajuste").length}</strong></p>
        <p>🔵 Transferencias: <strong>{movimientos.filter(m => m.tipo === "transferencia").length}</strong></p>
      </div>
    </div>
  );
}
