import { useState, useEffect } from "react";
import { httpRequest } from "../lib/api/httpClient";
import { API_ENDPOINTS } from "../lib/config/api.config";
import "../styles/proveedores.css";

export default function Proveedores() {
  const [proveedores, setProveedores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    ciudad: "",
    contacto: "",
    tipo: "Mayorista",
  });

  useEffect(() => {
    loadProveedores();
  }, []);

  const loadProveedores = async () => {
    setLoading(true);
    const response = await httpRequest("/api/proveedores");
    if (response.data) {
      setProveedores(response.data);
    }
    setLoading(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      // Update
      const response = await httpRequest(`/api/proveedores/${editingId}`, {
        method: "PUT",
        body: JSON.stringify(formData),
      });
      if (response.data) {
        setProveedores(proveedores.map(p => p.id === editingId ? response.data : p));
        alert("✅ Proveedor actualizado");
      }
      setEditingId(null);
    } else {
      // Create
      const response = await httpRequest("/api/proveedores", {
        method: "POST",
        body: JSON.stringify(formData),
      });
      if (response.data) {
        setProveedores([...proveedores, response.data]);
        alert("✅ Proveedor creado");
      }
    }
    resetForm();
  };

  const handleEdit = (proveedor) => {
    setFormData({
      nombre: proveedor.nombre,
      email: proveedor.email,
      telefono: proveedor.telefono,
      ciudad: proveedor.ciudad,
      contacto: proveedor.contacto,
      tipo: proveedor.tipo,
    });
    setEditingId(proveedor.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (confirm("¿Confirmar eliminación?")) {
      const response = await httpRequest(`/api/proveedores/${id}`, {
        method: "DELETE",
      });
      if (response.data) {
        setProveedores(proveedores.filter(p => p.id !== id));
        alert("✅ Proveedor eliminado");
      }
    }
  };

  const resetForm = () => {
    setFormData({ nombre: "", email: "", telefono: "", ciudad: "", contacto: "", tipo: "Mayorista" });
    setShowForm(false);
    setEditingId(null);
  };

  return (
    <div className="proveedores-container">
      <div className="proveedores-header">
        <h1>📦 Gestión de Proveedores</h1>
        <button className="btn-primary" onClick={() => { setShowForm(!showForm); if (showForm) resetForm(); }}>
          {showForm ? "❌ Cancelar" : "➕ Nuevo Proveedor"}
        </button>
      </div>

      {showForm && (
        <div className="proveedor-form">
          <h2>{editingId ? "✏️ Editar Proveedor" : "➕ Crear Proveedor"}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <input
                type="text"
                name="nombre"
                placeholder="Nombre de empresa"
                value={formData.nombre}
                onChange={handleInputChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-row">
              <input
                type="text"
                name="telefono"
                placeholder="Teléfono"
                value={formData.telefono}
                onChange={handleInputChange}
                required
              />
              <input
                type="text"
                name="ciudad"
                placeholder="Ciudad"
                value={formData.ciudad}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-row">
              <input
                type="text"
                name="contacto"
                placeholder="Contacto (nombre)"
                value={formData.contacto}
                onChange={handleInputChange}
                required
              />
              <select name="tipo" value={formData.tipo} onChange={handleInputChange}>
                <option>Mayorista</option>
                <option>Importador</option>
                <option>Fabricante</option>
                <option>Distribuidor</option>
              </select>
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
        <div className="proveedores-table-wrapper">
          <table className="proveedores-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Empresa</th>
                <th>Email</th>
                <th>Teléfono</th>
                <th>Ciudad</th>
                <th>Tipo</th>
                <th>Contacto</th>
                <th>Productos</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {proveedores.map((proveedor) => (
                <tr key={proveedor.id}>
                  <td className="id-cell">{proveedor.id}</td>
                  <td className="nombre-cell">{proveedor.nombre}</td>
                  <td>{proveedor.email}</td>
                  <td>{proveedor.telefono}</td>
                  <td>{proveedor.ciudad}</td>
                  <td className="tipo-badge">{proveedor.tipo}</td>
                  <td>{proveedor.contacto}</td>
                  <td className="cantidad-cell">{proveedor.productos}</td>
                  <td className={`estado ${proveedor.estado}`}>{proveedor.estado}</td>
                  <td className="acciones-cell">
                    <button className="btn-edit" onClick={() => handleEdit(proveedor)} title="Editar">
                      ✏️
                    </button>
                    <button className="btn-delete" onClick={() => handleDelete(proveedor.id)} title="Eliminar">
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
        <p>📊 Total de proveedores: <strong>{proveedores.length}</strong></p>
        <p>✅ Activos: <strong>{proveedores.filter(p => p.estado === "activo").length}</strong></p>
        <p>⚠️ Suspendidos: <strong>{proveedores.filter(p => p.estado === "suspendido").length}</strong></p>
      </div>
    </div>
  );
}
