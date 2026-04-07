<<<<<<< HEAD
import React, { useEffect, useState } from "react";
=======
﻿import React, { useEffect, useState } from "react";
>>>>>>> 5967deb883b21e288aeaf9f1a8fa0591b1892be1
import "../styles/Lista_productos.css";
import { resolveImageUrl, FALLBACK_IMAGE } from "../lib/services/imageUtils";
import { httpRequest } from "../lib/api/httpClient";
import { API_ENDPOINTS } from "../lib/config/api.config";
import { useAuthContext } from "../contexts/AuthContext";

const ModalAgregar = ({ onCerrar, onGuardar }) => {
  const [formData, setFormData] = useState({
    nombre: "",
    precio: "",
    id_categoria: "",
    id_proveedor: "",
    descripcion: "",
    estado: "",
    imagen: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onGuardar({
      ...formData,
      precio: parseFloat(formData.precio) || 0
    });
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h2>Agregar Producto</h2>

        <form onSubmit={handleSubmit}>
          <label>Nombre:</label>
          <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} required />

          <label>Precio:</label>
          <input type="number" name="precio" step="0.01" value={formData.precio} onChange={handleChange} required />

          <label>Categoria (ID):</label>
          <input type="text" name="id_categoria" value={formData.id_categoria} onChange={handleChange} required />

          <label>Proveedor (ID):</label>
          <input type="text" name="id_proveedor" value={formData.id_proveedor} onChange={handleChange} required />

          <label>Descripcion:</label>
          <textarea name="descripcion" rows="3" value={formData.descripcion} onChange={handleChange} />

          <label>Estado:</label>
              <select
                name="estado"
                value={formData.estado}
                onChange={handleChange}
                required
                >
              <option value="">Seleccione estado</option>
              <option value="Disponible">Disponible</option>
              <option value="Agotado">Agotado</option>
            </select>

          <label>Imagen (local, public/images/productos):</label>
          <input type="text" name="imagen" value={formData.imagen} onChange={handleChange} />

          <div className="modal-actions">
            <button type="submit" className="btn green">Agregar</button>
            <button type="button" onClick={onCerrar} className="btn red outline">Cancelar</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const ModalEdicion = ({ producto, onCerrar, onGuardar }) => {
  const [formData, setFormData] = useState(producto);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onGuardar({
      ...formData,
      precio: parseFloat(formData.precio) || 0
    });
  };

  if (!producto) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h2>Editar Producto: {producto.nombre}</h2>
        <form onSubmit={handleSubmit}>
          <label>ID:</label>
          <input type="text" name="id_productos" value={formData.id_productos} disabled className="disabled-input" />

          <label>Nombre:</label>
          <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} required />

          <label>Precio:</label>
          <input type="number" name="precio" value={formData.precio} onChange={handleChange} step="0.01" required />

          <label>Categoria (ID):</label>
          <input type="text" name="id_categoria" value={formData.id_categoria} onChange={handleChange} required />

          <label>Proveedor (ID):</label>
          <input type="text" name="id_proveedor" value={formData.id_proveedor} onChange={handleChange} required />

          <label>Descripcion:</label>
          <textarea name="descripcion" value={formData.descripcion} onChange={handleChange} rows="3" />

          <select
  name="estado"
  value={formData.estado}
  onChange={handleChange}
  required
>
  <option value="Disponible">Disponible</option>
  <option value="Agotado">Agotado</option>
</select>

          <label>Imagen (local, public/images/productos):</label>
          <input type="text" name="imagen" value={formData.imagen} onChange={handleChange} />

          <div className="modal-actions">
            <button type="submit" className="btn green">Guardar Cambios</button>
            <button type="button" onClick={onCerrar} className="btn red outline">Cancelar</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default function Lista_productos() {
  const { token, logout } = useAuthContext();
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [productoEditando, setProductoEditando] = useState(null);
  const [modalAgregarVisible, setModalAgregarVisible] = useState(false);

  const handleAuthError = (err) => {
    if (err?.status === 401 || err?.status === 403) {
      logout();
      setError("Sesion expirada. Inicia sesion nuevamente.");
      return true;
    }
    return false;
  };

  const fetchProductos = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await httpRequest(API_ENDPOINTS.products.crud, {
        auth: true,
        token
      });
      const productsFromApi = Array.isArray(data.products)
        ? data.products
        : Array.isArray(data.data)
        ? data.data
        : [];
      setProductos(productsFromApi);
    } catch (err) {
      if (handleAuthError(err)) return;
      setError(err.message || "Error de conexion con el servidor.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchProductos();
      return;
    }
    setLoading(false);
  }, [token]);

  const handleDelete = async (id) => {
    if (!window.confirm(`Eliminar producto ID ${id}?`)) return;

    const idNumerico = parseInt(String(id).replace(/[^\d]/g, ""), 10);
    if (isNaN(idNumerico)) {
      alert("Error: ID de producto no valido para la eliminacion.");
      return;
    }

    try {
      await httpRequest(`${API_ENDPOINTS.products.crud}/${idNumerico}`, {
        method: "DELETE",
        auth: true,
        token
      });
      setProductos(productos.filter((p) => p.id_productos !== idNumerico));
      alert(`Producto ${idNumerico} eliminado.`);
    } catch (err) {
      if (handleAuthError(err)) return;
      alert(err.message || "Error de conexion.");
    }
  };

  const handleEdit = (id) => {
    const idNumerico = parseInt(String(id).replace(/[^\d]/g, ""), 10);
    const productoAEditar = productos.find((p) => p.id_productos === idNumerico);
    setProductoEditando(productoAEditar || null);
  };

  const handleCloseModal = () => {
    setProductoEditando(null);
    setModalAgregarVisible(false);
  };

const handleUpdateSubmit = async (productoActualizado) => {

  const idNumerico = parseInt(
    String(productoActualizado.id_productos).replace(/[^\d]/g, ""),
    10
  );

  if (isNaN(idNumerico)) {
    alert("Error: ID de producto no valido para la actualizacion.");
    return;
  }

  
  const { id_productos, ...dataSinId } = productoActualizado;

  try {
    await httpRequest(`${API_ENDPOINTS.products.crud}/${idNumerico}`, {
      method: "PUT",
      data: dataSinId,
      auth: true,
      token
    });

    setProductos(
      productos.map((p) =>
        p.id_productos === productoActualizado.id_productos
          ? productoActualizado
          : p
      )
    );

    handleCloseModal();
    alert(`Producto ${productoActualizado.id_productos} actualizado.`);

  } catch (err) {
    if (handleAuthError(err)) return;
    alert(err.message || "Error de conexion.");
  }
};

  const handleAddSubmit = async (nuevoProducto) => {
    try {
      await httpRequest(API_ENDPOINTS.products.crud, {
        method: "POST",
        data: nuevoProducto,
        auth: true,
        token
      });
      alert("Producto agregado correctamente.");
      setModalAgregarVisible(false);
      fetchProductos();
    } catch (err) {
      if (handleAuthError(err)) return;
      alert(err.message || "Error de conexion.");
    }
  };

  return (
    <div className="entrada-page">
      <header className="top-bar">
        <div className="top-left">
          <div className="logo-wrap">
            <div className="logo-circle">M</div>
<<<<<<< HEAD
            <div className="brand">Portal #2</div>
=======
            <div className="brand">Mercapleno</div>
>>>>>>> 5967deb883b21e288aeaf9f1a8fa0591b1892be1
          </div>
        </div>
        <div className="top-right" />
      </header>

      <h1 className="page-title">Lista de Productos</h1>

      <main className="card-area">
        <section className="card list-card">
          <div className="table-container">
            <button
              className="btn green"
              style={{ marginBottom: "15px" }}
              onClick={() => setModalAgregarVisible(true)}
            >
              Agregar Producto
            </button>

            {loading && <p style={{ textAlign: "center" }}>Cargando...</p>}
            {error && <p className="error-message" style={{ color: "red" }}>{error}</p>}

            {!loading && !error && (
              <table className="product-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Precio</th>
                    <th>Categoria</th>
                    <th>Proveedor</th>
                    <th>Descripcion</th>
                    <th>Estado</th>
                    <th>Imagen</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {productos.length > 0 ? (
                    productos.map((p) => (
                      <tr key={p.id_productos}>
                        <td>{p.id_productos}</td>
                        <td>{p.nombre}</td>
                        <td>${p.precio}</td>
                        <td>{p.id_categoria}</td>
                        <td>{p.id_proveedor}</td>
                        <td>{p.descripcion}</td>
                        <td>{p.estado}</td>
                        <td className="img-cell">
                          <img
                            src={resolveImageUrl(p.imagen)}
                            alt={p.nombre}
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = FALLBACK_IMAGE;
                            }}
                          />
                        </td>
                        <td className="action-cell">
                          <button onClick={() => handleDelete(p.id_productos)} className="btn small red">
                            Eliminar
                          </button>
                          <button onClick={() => handleEdit(p.id_productos)} className="btn small yellow">
                            Editar
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="9" style={{ textAlign: "center" }}>No se encontraron productos.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>

          <div className="card-footer">
            <button className="btn green" onClick={() => window.history.back()}>Volver</button>
          </div>
        </section>
      </main>

      {productoEditando && (
        <ModalEdicion
          producto={productoEditando}
          onCerrar={handleCloseModal}
          onGuardar={handleUpdateSubmit}
        />
      )}

      {modalAgregarVisible && (
        <ModalAgregar
          onCerrar={handleCloseModal}
          onGuardar={handleAddSubmit}
        />
      )}

      <footer className="site-footer">
        <div className="footer-inner">
          <div>2025 Portal 2 Todos los derechos reservados.</div>
          <div className="socials">WhatsApp · Facebook · Instagram</div>
        </div>
      </footer>
    </div>
  );
}
