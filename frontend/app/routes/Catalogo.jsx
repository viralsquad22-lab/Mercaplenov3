import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartContext } from '../contexts/CartContext';
import { useAuthContext } from '../contexts/AuthContext';
import { httpRequest } from '../lib/api/httpClient';
import '../styles/catalogo.css';

export default function Catalogo() {
  const navigate = useNavigate();
  const { addToCart } = useCartContext();
  const { user, token } = useAuthContext();
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filtros
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('todas');
  const [priceRange, setPriceRange] = useState([0, 5000000]);
  
  // Admin
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    precio: 0,
    stock: 0,
    categoria: 'Electrónica',
    descripcion: ''
  });
  
  const isAdmin = user && (user.id_rol === 1 || user.id_rol === 2);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const [prodRes, catRes] = await Promise.all([
      httpRequest('/api/sales/products'),
      httpRequest('/api/sales/categories')
    ]);
    
    if (prodRes.products) {
      setProductos(prodRes.products);
    } else if (prodRes.data) {
      setProductos(prodRes.data);
    }
    
    if (catRes.categories) {
      setCategorias(catRes.categories);
    }
    
    setLoading(false);
  };

  // Filtrar productos
  const filteredProductos = productos.filter(p => {
    const matchSearch = p.nombre.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = selectedCategory === 'todas' || p.categoria === selectedCategory;
    const matchPrice = p.precio >= priceRange[0] && p.precio <= priceRange[1];
    return matchSearch && matchCategory && matchPrice;
  });

  const handleAddToCart = (producto) => {
    addToCart(producto);
    alert(`✅ ${producto.nombre} agregado al carrito`);
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await httpRequest('/api/productos', {
        method: 'POST',
        data: formData,
        auth: true,
        token: token
      });
      setFormData({ nombre: '', precio: 0, stock: 0, categoria: 'Electrónica', descripcion: '' });
      setShowAddForm(false);
      alert('✅ Producto agregado exitosamente');
      loadData();
    } catch (err) {
      alert('Error al agregar el producto: ' + err.message);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (confirm('¿Estás seguro de que deseas eliminar este producto?')) {
      try {
        await httpRequest(`/api/productos/${id}`, {
           method: 'DELETE',
           auth: true,
           token: token
        });
        alert('✅ Producto eliminado');
        loadData();
      } catch (err) {
        alert('Error al eliminar el producto: ' + err.message);
      }
    }
  };

  const handleNavigateToCart = () => {
    navigate('/cart');
  };

  return (
    <div className="catalogo-container">
      {/* Header */}
      <div className="catalogo-header">
        <div className="catalogo-header-content">
          <h1>🛍️ Catálogo de Productos</h1>
          <p>Explora nuestro inventario de {filteredProductos.length} productos disponibles</p>
        </div>
        {isAdmin && (
          <button className="btn-add-product" onClick={() => setShowAddForm(!showAddForm)}>
            {showAddForm ? '❌ Cancelar' : '➕ Agregar Producto'}
          </button>
        )}
      </div>

      {/* Formulario Agregar Producto (Admin) */}
      {showAddForm && isAdmin && (
        <div className="add-product-form">
          <h2>Agregar Nuevo Producto</h2>
          <form onSubmit={handleAddProduct}>
            <div className="form-row">
              <input
                type="text"
                placeholder="Nombre del producto"
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                required
              />
              <input
                type="number"
                placeholder="Precio"
                value={formData.precio}
                onChange={(e) => setFormData({ ...formData, precio: Number(e.target.value) })}
                required
              />
            </div>
            <div className="form-row">
              <input
                type="number"
                placeholder="Stock"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                required
              />
              <select
                value={formData.categoria}
                onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
              >
                {categorias.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <textarea
              placeholder="Descripción"
              value={formData.descripcion}
              onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
              rows="3"
            />
            <button type="submit" className="btn-submit">Agregar Producto</button>
          </form>
        </div>
      )}

      {/* Filtros */}
      <div className="filtros-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Buscar productos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filtros">
          {/* Categoría */}
          <div className="filtro-group">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="filtro-select"
            >
              <option value="todas">📦 Todas las categorías</option>
              {categorias.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Precio */}
          <div className="filtro-group">
            <label>Precio: ${priceRange[0].toLocaleString()} - ${priceRange[1].toLocaleString()}</label>
            <input
              type="range"
              min="0"
              max="5000000"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
              className="price-slider"
            />
          </div>
        </div>
      </div>

      {/* Estadísticas */}
      <div className="stats-bar">
        <span>📊 Mostrando {filteredProductos.length} de {productos.length} productos</span>
      </div>

      {/* Grid de Productos */}
      {loading ? (
        <div className="loading">⏳ Cargando productos...</div>
      ) : filteredProductos.length === 0 ? (
        <div className="no-products">
          <p>😞 No se encontraron productos que coincidan con los filtros</p>
          <button onClick={() => {
            setSearchTerm('');
            setSelectedCategory('todas');
            setPriceRange([0, 5000000]);
          }} className="btn-reset">
            Limpiar filtros
          </button>
        </div>
      ) : (
        <div className="productos-grid">
          {filteredProductos.map((product) => (
            <div key={product.id} className="producto-card">
              <div className="producto-header">
                <div className="producto-categoria">{product.categoria}</div>
                <div className={`producto-stock ${product.stock > 0 ? 'disponible' : 'agotado'}`}>
                  {product.stock > 0 ? `${product.stock} en stock` : 'Agotado'}
                </div>
              </div>

              <div className="producto-body">
                <h3>{product.nombre}</h3>
                <p className="producto-desc">{product.descripcion}</p>
                
                <div className="producto-precio">
                  ${product.precio.toLocaleString('es-CO', {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0
                  })}
                </div>
              </div>

              <div className="producto-footer">
                {product.stock > 0 ? (
                  <button
                    className="btn-add-cart"
                    onClick={() => handleAddToCart(product)}
                  >
                    🛒 Agregar
                  </button>
                ) : (
                  <button className="btn-add-cart disabled" disabled>
                    Agotado
                  </button>
                )}
                
                {isAdmin && (
                  <button
                    className="btn-delete"
                    onClick={() => handleDeleteProduct(product.id)}
                    title="Eliminar producto"
                  >
                    🗑️
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Botón Carrito Flotante */}
      <button className="btn-cart-float" onClick={handleNavigateToCart}>
        🛒 Ver Carrito
      </button>
    </div>
  );
}
