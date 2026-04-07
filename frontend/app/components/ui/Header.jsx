import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom'; 
import { useCartContext } from '../../contexts/CartContext';
import { useAuthContext } from '../../contexts/AuthContext'; 

function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const { totalItems } = useCartContext();
  const { getUserName, logout, user } = useAuthContext(); 
  const [showAdminMenu, setShowAdminMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const userName = getUserName();
  const isAdmin = user && (user.id_rol === 1 || user.id_rol === 2);

  const adminModules = [
    { name: '📊 Ventas', path: '/sales-dashboard' },
    { name: '👥 Clientes', path: '/clients-analytics' },
    { name: '📦 Proveedores', path: '/proveedores' },
    { name: '🎁 Promociones', path: '/promociones' },
    { name: '📋 Movimientos', path: '/movimientos' },
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setShowAdminMenu(false);
  };

  return (
    <header className="header-premium">
      <nav className="barra-navegacion">
        {/* Logo Section */}
        <div className="logo-section">
          <div className="logo-container" onClick={() => navigate('/')} style={{cursor: 'pointer'}}>
            <div className="logo-icon">📦</div>
            <div className="logo-text">
<<<<<<< HEAD
              <h1>Portal #2</h1>
=======
              <h1>Mercapleno</h1>
>>>>>>> 5967deb883b21e288aeaf9f1a8fa0591b1892be1
              {isAdmin && <span className="admin-badge">👨‍💼 Admin</span>}
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <div className="nav-center">
          <button 
            className={`nav-btn ${location.pathname === '/catalogo' ? 'active' : ''}`}
            onClick={() => navigate('/catalogo')} 
          >
            🛍️ Catálogo
          </button>

          {isAdmin && (
            <div className="admin-dropdown">
              <button 
                className={`nav-btn admin-toggle ${showAdminMenu ? 'active' : ''}`}
                onClick={() => setShowAdminMenu(!showAdminMenu)}
              >
                ⚙️ Administración
                <span className="dropdown-arrow">▼</span>
              </button>
              
              {showAdminMenu && (
                <div className="dropdown-menu">
                  {adminModules.map((module) => (
                    <button
                      key={module.path}
                      className={`dropdown-item ${location.pathname === module.path ? 'active' : ''}`}
                      onClick={() => handleNavigation(module.path)}
                    >
                      {module.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Cart Button */}
          <button 
            className={`nav-btn cart-btn ${location.pathname === '/cart' ? 'active' : ''}`}
            onClick={() => navigate('/cart')}
          >
            🛒 <span className="cart-count">{totalItems}</span>
          </button>
        </div>

        {/* User Section */}
        <div className="user-section">
          <div className="user-info">
            <span className="user-label">Conectado como</span>
            <span className="user-name">👤 {userName}</span>
          </div>
          <button 
            className="logout-btn"
            onClick={handleLogout}
          >
            🚪 Salir
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Header;
