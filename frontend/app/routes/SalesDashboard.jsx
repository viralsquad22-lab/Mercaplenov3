import React, { useEffect, useState } from "react";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { httpRequest } from "../lib/api/httpClient";
import "../styles/dashboard.css";

const SalesDashboard = () => {
  const [dashData, setDashData] = useState(null);
  const [categorySales, setCategorySales] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [monthlySales, setMonthlySales] = useState([]);
  const [loading, setLoading] = useState(true);

  const COLORS = ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0", "#9966FF"];

  useEffect(() => {
    const fetchReports = async () => {
      try {
        setLoading(true);
        
        const [dashboard, category, products, monthly] = await Promise.all([
          httpRequest("/api/reports/dashboard"),
          httpRequest("/api/reports/sales-by-category"),
          httpRequest("/api/reports/top-products"),
          httpRequest("/api/reports/monthly-sales")
        ]);

        setDashData(dashboard);
        setCategorySales(category.data || []);
        setTopProducts(products.data || []);
        setMonthlySales(monthly.data || []);
      } catch (error) {
        console.error("Error cargando reportes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0
    }).format(value);
  };

  if (loading) {
    return <div className="dashboard-loading">Cargando reportes...</div>;
  }

  return (
    <div className="sales-dashboard">
      <div className="dashboard-header">
        <h1>📊 Dashboard de Ventas</h1>
        <p>Resumen de tu negocio en tiempo real</p>
      </div>

      {/* KPIs Principales */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon">💰</div>
          <div className="kpi-content">
            <h3>Total de Ventas</h3>
            <p className="kpi-value">{formatCurrency(dashData?.totalVentas || 0)}</p>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon">📦</div>
          <div className="kpi-content">
            <h3>Total de Órdenes</h3>
            <p className="kpi-value">{dashData?.totalOrdenes || 0}</p>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon">🛒</div>
          <div className="kpi-content">
            <h3>Ticket Promedio</h3>
            <p className="kpi-value">{formatCurrency(dashData?.ticketPromedio || 0)}</p>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon">📊</div>
          <div className="kpi-content">
            <h3>Productos en Stock</h3>
            <p className="kpi-value">{dashData?.productosEnStock || 0} / {dashData?.totalProductos || 0}</p>
          </div>
        </div>
      </div>

      {/* Gráficos */}
      <div className="charts-grid">
        {/* Gráfico de Línea - Ventas Mensuales */}
        <div className="chart-container">
          <h2>Ventas Mensuales</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlySales}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" />
              <YAxis />
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="ventas" 
                stroke="#36A2EB" 
                strokeWidth={2}
                name="Ventas"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Gráfico de Barras - Ventas por Categoría */}
        <div className="chart-container">
          <h2>Ventas por Categoría</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categorySales}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Legend />
              <Bar dataKey="ventas" fill="#4BC0C0" name="Ventas" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Gráfico Circular - Distribución de Categorías */}
        <div className="chart-container">
          <h2>Distribución de Ventas</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categorySales}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, ventas }) => `${name}: ${formatCurrency(ventas)}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="ventas"
              >
                {categorySales.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value)} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Tabla de Top 10 Productos */}
        <div className="chart-container">
          <h2>Top 10 Productos Más Vendidos</h2>
          <div className="table-container">
            <table className="products-table">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Cantidad</th>
                  <th>Total Vendido</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((product, idx) => (
                  <tr key={idx}>
                    <td>{product.nombre}</td>
                    <td className="quantity">{product.cantidad}</td>
                    <td className="total">{formatCurrency(product.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesDashboard;
