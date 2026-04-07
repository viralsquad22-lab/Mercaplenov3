import React, { useEffect, useState } from "react";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { httpRequest } from "../lib/api/httpClient";
import "../styles/clients-analytics.css";

const ClientsAnalytics = () => {
  const [dashData, setDashData] = useState(null);
  const [ranking, setRanking] = useState([]);
  const [cityData, setCityData] = useState([]);
  const [lifetimeSegments, setLifetimeSegments] = useState([]);
  const [growthData, setGrowthData] = useState([]);
  const [loading, setLoading] = useState(true);

  const COLORS = ["#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA07A", "#98D8C8"];

  useEffect(() => {
    const fetchReports = async () => {
      try {
        setLoading(true);
        
        const [dashboard, rank, city, lifetime, growth] = await Promise.all([
          httpRequest("/api/reports/clients-dashboard"),
          httpRequest("/api/reports/clients-ranking"),
          httpRequest("/api/reports/clients-by-city"),
          httpRequest("/api/reports/clients-lifetime"),
          httpRequest("/api/reports/clients-growth")
        ]);

        setDashData(dashboard);
        setRanking(rank.data || []);
        setCityData(city.data || []);
        setLifetimeSegments(lifetime.data || []);
        setGrowthData(growth.data || []);
      } catch (error) {
        console.error("Error cargando reportes de clientes:", error);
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
    return <div className="clients-loading">Cargando análisis de clientes...</div>;
  }

  return (
    <div className="clients-analytics">
      <div className="analytics-header">
        <h1>👥 Análisis de Clientes</h1>
        <p>Comportamiento y segmentación de tu base de clientes</p>
      </div>

      {/* KPIs Principales */}
      <div className="metrics-grid">
        <div className="metric-card teal">
          <div className="metric-icon">👥</div>
          <div className="metric-content">
            <h3>Total de Clientes</h3>
            <p className="metric-value">{dashData?.totalClientes || 0}</p>
          </div>
        </div>

        <div className="metric-card blue">
          <div className="metric-icon">🔥</div>
          <div className="metric-content">
            <h3>Clientes Activos</h3>
            <p className="metric-value">{dashData?.clientesActivos || 0}</p>
          </div>
        </div>

        <div className="metric-card orange">
          <div className="metric-icon">💰</div>
          <div className="metric-content">
            <h3>Ticket Promedio</h3>
            <p className="metric-value">{formatCurrency(dashData?.compraPromedio || 0)}</p>
          </div>
        </div>

        <div className="metric-card purple">
          <div className="metric-icon">⭐</div>
          <div className="metric-content">
            <h3>Cliente de Oro</h3>
            <p className="metric-sub">{dashData?.clienteMasValioso}</p>
            <p className="metric-value-small">{formatCurrency(dashData?.ingresoClienteMasValioso || 0)}</p>
          </div>
        </div>

        <div className="metric-card green">
          <div className="metric-icon">📊</div>
          <div className="metric-content">
            <h3>Compras Promedio</h3>
            <p className="metric-value">{dashData?.frecuenciaPromedio} comp/cli</p>
          </div>
        </div>
      </div>

      {/* Gráficos */}
      <div className="analytics-grid">
        {/* Gráfico de Línea - Crecimiento de Clientes */}
        <div className="chart-box">
          <h2>📈 Crecimiento de Clientes</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={growthData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Line 
                yAxisId="left"
                type="monotone" 
                dataKey="nuevoClientes" 
                stroke="#FF6B6B" 
                strokeWidth={2}
                name="Nuevos Clientes"
              />
              <Line 
                yAxisId="right"
                type="monotone" 
                dataKey="totalAcumulado" 
                stroke="#4ECDC4" 
                strokeWidth={2}
                name="Total Acumulado"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Gráfico de Barras - Top 10 Clientes */}
        <div className="chart-box">
          <h2>🏆 Top 10 Clientes por Gasto</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={ranking}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="nombre" angle={-45} textAnchor="end" height={80} />
              <YAxis />
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Legend />
              <Bar dataKey="totalGasto" fill="#45B7D1" name="Gasto Total" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Gráfico Circular - Segmentación por Valor */}
        <div className="chart-box">
          <h2>🎯 Segmentación de Clientes</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={lifetimeSegments}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, clientes }) => `${name}: ${clientes}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="clientes"
              >
                {lifetimeSegments.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Gráfico de Barras - Clientes por Ciudad */}
        <div className="chart-box">
          <h2>🏙️ Clientes por Ciudad</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={cityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="ciudad" angle={-45} textAnchor="end" height={80} />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="clientes" fill="#FFA07A" name="Número de Clientes" />
              <Bar yAxisId="right" dataKey="gastoPorCliente" fill="#98D8C8" name="Gasto por Cliente" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Tabla de Ranking */}
        <div className="chart-box full-width">
          <h2>📋 Ranking Completo de Clientes</h2>
          <div className="table-scroll">
            <table className="clients-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Cliente</th>
                  <th>Ciudad</th>
                  <th>Compras</th>
                  <th>Gasto Total</th>
                  <th>Gasto Promedio</th>
                </tr>
              </thead>
              <tbody>
                {ranking.map((client) => (
                  <tr key={client.ranking} className={`tier-${getTier(client.totalGasto)}`}>
                    <td className="ranking-number">{client.ranking}</td>
                    <td className="client-name">{client.nombre}</td>
                    <td>{client.ciudad}</td>
                    <td className="center">{client.compras}</td>
                    <td className="amount">{formatCurrency(client.totalGasto)}</td>
                    <td className="amount">{formatCurrency(client.totalGasto / client.compras)}</td>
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

function getTier(gasto) {
  if (gasto >= 5000000) return "vip";
  if (gasto >= 2000000) return "premium";
  if (gasto > 0) return "regular";
  return "new";
}

export default ClientsAnalytics;
