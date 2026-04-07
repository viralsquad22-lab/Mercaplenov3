import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "../components/ui/ProductCard";
import FilterBar from "../components/features/FilterBar";
import { getProducts, getCategories } from "../lib/services/productData";
import { useAuthContext } from "../contexts/AuthContext";

import "../styles/base.css";
import "../styles/inventory.css";

function InventoryPage() {
  const navigate = useNavigate();
  const { logout } = useAuthContext();

  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [loadError, setLoadError] = useState("");

  const [currentFilters, setCurrentFilters] = useState({
    nombre: "",
    categoria: "todas",
    precioMin: "",
    precioMax: ""
  });

  const handleUnauthorizedAccess = useCallback(() => {
    console.error("Acceso no autorizado. Redirigiendo a Login.");
    logout();
    navigate("/login");
  }, [navigate, logout]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await getCategories();

        const categoriesArray = Array.isArray(response)
          ? response
          : response?.data || response?.categories || [];

        setCategories([{ value: "todas", label: "Todas las categorias" }, ...categoriesArray]);
      } catch (error) {
        if (error?.status === 401 || error?.status === 403) {
          handleUnauthorizedAccess();
          return;
        }

        console.error("Error al cargar categorias:", error);
        setCategories([{ value: "todas", label: "Todas las categorias" }]);
      }
    };

    fetchCategories();
  }, [handleUnauthorizedAccess]);

  const fetchFilteredProducts = useCallback(
    async (filters) => {
      setIsLoading(true);
      setLoadError("");

      try {
        const data = await getProducts(
          filters.nombre,
          filters.categoria,
          filters.precioMin,
          filters.precioMax
        );

        const productsArray = Array.isArray(data)
          ? data
          : data?.data || data?.products || [];

        setProducts(productsArray);
      } catch (error) {
        if (error?.status === 401 || error?.status === 403) {
          handleUnauthorizedAccess();
          return;
        }

        console.error("Error al cargar productos filtrados:", error);
        setLoadError(error?.message || "No se pudieron cargar los productos.");
        setProducts([]);
      } finally {
        setIsLoading(false);
      }
    },
    [handleUnauthorizedAccess]
  );

  useEffect(() => {
    fetchFilteredProducts(currentFilters);
  }, [currentFilters, fetchFilteredProducts]);

  const handleFilterChange = useCallback((newFilters) => {
    setCurrentFilters(newFilters);
  }, []);

  const visibleCategories = categories.filter((cat) => cat.value !== "todas");

  return (
    <div className="inventory-page-container">
      <header className="catalog-header">
        <div className="catalog-title">
          <span className="catalog-eyebrow">Catalogo</span>
          <h1>Productos disponibles</h1>
          <p>Explora novedades, filtra por categoria y arma tu pedido en minutos.</p>
        </div>
        <div className="catalog-stats">
          <div className="stat-card">
            <span>Productos</span>
            <strong>{isLoading ? "-" : products.length}</strong>
          </div>
          <div className="stat-card">
            <span>Categorias</span>
            <strong>{visibleCategories.length}</strong>
          </div>
        </div>
      </header>

      <FilterBar onFilterChange={handleFilterChange} categories={categories} />

      {loadError && !isLoading && <p className="catalog-empty">{loadError}</p>}

      {isLoading ? (
        <p className="catalog-loading">Cargando productos...</p>
      ) : (
        <section className="catalogo">
          {products.length > 0 ? (
            products.map((product) => <ProductCard key={product.id} product={product} />)
          ) : (
            <p className="catalog-empty">No se encontraron productos que coincidan con los filtros.</p>
          )}
        </section>
      )}
    </div>
  );
}

export default InventoryPage;