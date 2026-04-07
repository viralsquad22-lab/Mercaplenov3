import { useState, useEffect } from "react";
import { httpRequest } from "../lib/api/httpClient";
import { API_ENDPOINTS } from "../lib/config/api.config";
import "../styles/promociones.css";

export default function Promociones() {
  const [promociones, setPromociones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    codigo: "",
    descripcion: "",
    descuento: 0,
    tipo: "porcentaje",
    fechaInicio: "",
    fechaFin: "",
    productosAplicables: "todos",
  });

  useEffect(() => {
    loadPromociones();
  }, []);

  const loadPromociones = async () => {
    setLoading(true);
    const response = await httpRequest("/api/promociones");
    if (response.data) {
      setPromociones(response.data);
    }
    setLoading(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === "descuento" ? Number(value) : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      // Update
      const response = await httpRequest(`/api/promociones/${editingId}`, {
        method: "PUT",
        body: JSON.stringify(formData),
      });
      if (response.data) {
        setPromociones(promociones.map(p => p.id === editingId ? response.data : p));
        alert("✅ Promoción actualizada");
      }
      setEditingId(null);
    } else {
      // Create
      const response = await httpRequest("/api/promociones", {
        method: "POST",
        body: JSON.stringify(formData),
      });
      if (response.data) {
        setPromociones([...promociones, response.data]);
        alert("✅ Promoción creada");
      }
    }
    resetForm();
  };

  const handleEdit = (promocion) => {
    setFormData({
      codigo: promocion.codigo,
      descripcion: promocion.descripcion,
      descuento: promocion.descuento,
      tipo: promocion.tipo,
      fechaInicio: promocion.fechaInicio,
      fechaFin: promocion.fechaFin,
      productosAplicables: promocion.productosAplicables,
    });
    setEditingId(promocion.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (confirm("¿Confirmar eliminación?")) {
      const response = await httpRequest(`/api/promociones/${id}`, {
        method: "DELETE",
      });
      if (response.data) {
        setPromociones(promociones.filter(p => p.id !== id));
        alert("✅ Promoción eliminada");
      }
    }
  };

  const resetForm = () => {
    setFormData({ codigo: "", descripcion: "", descuento: 0, tipo: "porcentaje", fechaInicio: "", fechaFin: "", productosAplicables: "todos" });
    setShowForm(false);
    setEditingId(null);
  };

  const formatDescuento = (promocion) => {
    if (promocion.tipo === "porcentaje") return `${promocion.descuento}%`;
    if (promocion.tipo === "fijo") return `$${promocion.descuento.toLocaleString()}`;
    return "Envío gratis";
  };

  return (
    <div className="promociones-container">
      <div className="promociones-header">
        <h1>🎁 Gestión de Promociones</h1>
        <button className="btn-primary" onClick={() => { setShowForm(!showForm); if (showForm) resetForm(); }}>
          {showForm ? "❌ Cancelar" : "➕ Nueva Promoción"}
        </button>
      </div>

      {showForm && (
        <div className="promocion-form">
          <h2>{editingId ? "✏️ Editar Promoción" : "➕ Crear Promoción"}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <input
                type="text"
                name="codigo"
                placeholder="Código de promoción (ej: SPRING25)"
                value={formData.codigo}
                onChange={handleInputChange}
                required
              />
              <input
                type="text"
                name="descripcion"
                placeholder="Descripción"
                value={formData.descripcion}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-row">
              <input
                type="number"
                name="descuento"
                placeholder="Valor descuento"
                value={formData.descuento}
                onChange={handleInputChange}
                required
              />
              <select name="tipo" value={formData.tipo} onChange={handleInputChange}>
                <option value="porcentaje">Porcentaje %</option>
                <option value="fijo">Monto fijo $</option>
                <option value="envio">Envío gratis</option>
                <option value="cashback">Cashback</option>
              </select>
            </div>
            <div className="form-row">
              <input
                type="date"
                name="fechaInicio"
                value={formData.fechaInicio}
                onChange={handleInputChange}
                required
              />
              <input
                type="date"
                name="fechaFin"
                value={formData.fechaFin}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-row">
              <input
                type="text"
                name="productosAplicables"
                placeholder="todos O lista de IDs (ej: 1,2,3)"
                value={formData.productosAplicables}
                onChange={handleInputChange}
              />
            </div>
            <div className="form-buttons">
              <button type="submit" className="btn-save">
                {editingId ? "💾 Actualizar" : "➕ Crear"}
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
        <div className="promociones-table-wrapper">
          <table className="promociones-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Código</th>
                <th>Descripción</th>
                <th>Descuento</th>
                <th>Inicio</th>
                <th>Fin</th>
                <th>Usos</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {promociones.map((promo) => {
                const hoy = new Date();
                const inicio = new Date(promo.fechaInicio);
                const fin = new Date(promo.fechaFin);
                const vigente = hoy >= inicio && hoy <= fin;
                
                return (
                  <tr key={promo.id} className={vigente ? "vigente" : "vencida"}>
                    <td className="id-cell">{promo.id}</td>
                    <td className="codigo-badge">{promo.codigo}</td>
                    <td className="descripcion-cell">{promo.descripcion}</td>
                    <td className="descuento-cell">{formatDescuento(promo)}</td>
                    <td>{promo.fechaInicio}</td>
                    <td>{promo.fechaFin}</td>
                    <td className="usos-cell">{promo.usos}</td>
                    <td className={`estado estado-${promo.estado}`}>{promo.estado}</td>
                    <td className="acciones-cell">
                      <button className="btn-edit" onClick={() => handleEdit(promo)} title="Editar">
                        ✏️
                      </button>
                      <button className="btn-delete" onClick={() => handleDelete(promo.id)} title="Eliminar">
                        🗑️
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="stats-divider">
        <p>📊 Total de promociones: <strong>{promociones.length}</strong></p>
        <p>✅ Activas: <strong>{promociones.filter(p => p.estado === "activo").length}</strong></p>
        <p>⏰ Vigentes hoy: <strong>{promociones.filter(p => {
          const hoy = new Date();
          const inicio = new Date(p.fechaInicio);
          const fin = new Date(p.fechaFin);
          return hoy >= inicio && hoy <= fin && p.estado === "activo";
        }).length}</strong></p>
        <p>💰 Uso total: <strong>{promociones.reduce((s, p) => s + p.usos, 0)} veces</strong></p>
      </div>
    </div>
  );
}
