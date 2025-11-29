import React, { useState } from 'react'; // Importamos useState
import './App.css';
import { LayoutDashboard, Users, Wallet, Settings, Bell, TrendingUp, AlertTriangle, CheckCircle, RefreshCw } from 'lucide-react';
import { scenarioCrisis, scenarioSuccess, UMBRAL_RENTABILIDAD } from './data/mockData';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

function App() {
  // ESTADO: ¿Estamos mostrando datos buenos (true) o malos (false)?
  // Empezamos en 'false' (Modo Crisis)
 const [isSuccessMode, setIsSuccessMode] = useState(false);

  // NUEVO: Estado para la notificación
  const [notification, setNotification] = useState(null);

  // NUEVO: Función para mostrar el mensaje y borrarlo a los 3 segundos
  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  // Seleccionamos los datos según el estado
  const currentData = isSuccessMode ? scenarioSuccess : scenarioCrisis;

  // Cálculos dinámicos (se recalculan cuando cambia el estado)
  const proyeccionAnual = currentData.ventasMes * 12;
  
  // Detectar alerta (revisamos los ultimos 3 meses de los datos ACTUALES)
  const ultimos3Meses = currentData.historialVentas.slice(-3);
  const mesesMalos = ultimos3Meses.filter(d => d.venta < UMBRAL_RENTABILIDAD);
  const hayAlerta = mesesMalos.length === 3;

  // Configuración del Gráfico
  const chartOptions = {
    responsive: true,
    animation: { duration: 1000 }, // Animación suave al cambiar
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Revenue History (Last 6 Months)' },
    },
    scales: {
      y: { beginAtZero: true, grid: { color: '#f1f5f9' } }
    }
  };

  const chartData = {
    labels: currentData.historialVentas.map(d => d.mes),
    datasets: [
      {
        label: 'Monthly Revenue ($)',
        data: currentData.historialVentas.map(d => d.venta),
        // Si es éxito = Verde, Si es crisis = Azul (o Rojo)
        borderColor: isSuccessMode ? '#22c55e' : '#3b82f6', 
        backgroundColor: isSuccessMode ? 'rgba(34, 197, 94, 0.5)' : 'rgba(59, 130, 246, 0.5)',
        tension: 0.4,
      },
      {
        label: 'Safety Threshold ($15k)',
        data: Array(6).fill(UMBRAL_RENTABILIDAD),
        borderColor: '#ef4444',
        borderDash: [5, 5],
        pointRadius: 0,
        borderWidth: 2,
      }
    ],
  };

  // Función para cambiar de modo
  const toggleScenario = () => {
    setIsSuccessMode(!isSuccessMode);
  };

 return (
    <div className="dashboard-container">
      
      {/* NOTIFICACIÓN FLOTANTE (TOAST) */}
      {notification && (
        <div style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          background: '#1e293b',
          color: 'white',
          padding: '12px 24px',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          zIndex: 1000,
          animation: 'fadeIn 0.3s ease'
        }}>
          <CheckCircle size={18} color="#22c55e" />
          {notification}
        </div>
      )}

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="brand">
          <div className="logo-circle">Z</div> Zero Club
        </div>
        
        <nav>
          <div className="menu-item active"><LayoutDashboard size={20} /> Dashboard</div>
          
          {/* Botones con interacción simulada */}
          <div className="menu-item" onClick={() => showNotification("Navigating to Finance...")}>
            <Wallet size={20} /> Finance
          </div>
          <div className="menu-item" onClick={() => showNotification("Loading User Database...")}>
            <Users size={20} /> Users
          </div>
          <div className="menu-item" onClick={() => showNotification("Opening Settings...")}>
            <Settings size={20} /> Settings
          </div>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">
        
        <header className="header">
          <div>
            <h1>Hello, Admin 👋</h1>
            <p className="subtitle">Here is your daily summary for Zero Club Business.</p>
          </div>
          <div className="date-badge" style={{display: 'flex', alignItems: 'center', gap: '8px', background: 'white', padding: '10px 20px', borderRadius: '30px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)'}}>
            <Bell size={16} /> November 2025
          </div>
        </header>

        {/* ALERTA DINÁMICA */}
        {hayAlerta ? (
          <div className="alert-box">
            <div className="alert-title"><AlertTriangle size={24} /> Warning: Revenue Alert</div>
            <p>Revenue has been below the <strong>${UMBRAL_RENTABILIDAD.toLocaleString()} safety threshold</strong> for the last 3 months.</p>
          </div>
        ) : (
          <div className="alert-box" style={{backgroundColor: '#f0fdf4', borderColor: '#bbf7d0', color: '#166534'}}>
            <div className="alert-title"><CheckCircle size={24} /> Financial Health: Excellent</div>
            <p>Great job! Revenue is consistently <strong>above the threshold</strong>. The company is growing.</p>
          </div>
        )}

        {/* KPI CARDS */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-title">Daily Revenue</div>
            <div className="stat-value">${currentData.ventasDia.toLocaleString()}</div>
          </div>
          <div className="stat-card">
            <div className="stat-title">Weekly Revenue</div>
            <div className="stat-value">${currentData.ventasSemana.toLocaleString()}</div>
          </div>
          <div className="stat-card">
            <div className="stat-title">Monthly Revenue</div>
            <div className="stat-value">${currentData.ventasMes.toLocaleString()}</div>
          </div>
          <div className="stat-card" style={{borderLeft: `4px solid ${isSuccessMode ? '#22c55e' : '#3b82f6'}`}}>
            <div className="stat-title">Annual Projection</div>
            <div className="stat-value" style={{color: isSuccessMode ? '#22c55e' : '#3b82f6'}}>
              ${proyeccionAnual.toLocaleString()}
            </div>
          </div>
        </div>

        {/* CHART SECTION */}
        <div className="charts-section">
          <div className="chart-container">
            <Line options={chartOptions} data={chartData} />
          </div>
          
          <div className="chart-container" style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
             <h3 style={{margin: 0}}>Quick Actions</h3>
             
             <button 
                onClick={() => {
                   toggleScenario();
                   showNotification(isSuccessMode ? "Simulation: Crisis Mode Activated" : "Simulation: Success Mode Activated");
                }}
                style={{
                  padding: '12px', 
                  background: isSuccessMode ? '#ef4444' : '#22c55e',
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '8px', 
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                }}>
                <RefreshCw size={18} />
                {isSuccessMode ? 'Simulate Crisis Mode' : 'Simulate Success Mode'}
             </button>

             {/* Botón de PDF con Feedback */}
             <button 
                onClick={() => showNotification("Downloading Report_Nov_2025.pdf ...")}
                style={{padding: '12px', background: 'white', color: '#0f172a', border: '1px solid #cbd5e1', borderRadius: '8px', cursor: 'pointer'}}>
                Download Report (PDF)
             </button>
             
             {/* Botón de Campañas con Feedback */}
             <button 
                onClick={() => showNotification("Redirecting to Ad Manager...")}
                style={{padding: '12px', background: 'white', color: '#0f172a', border: '1px solid #cbd5e1', borderRadius: '8px', cursor: 'pointer'}}>
                Manage Campaigns
             </button>

             <div style={{marginTop: 'auto', padding: '15px', background: '#f8fafc', borderRadius: '8px', fontSize: '0.9rem', color: '#64748b'}}>
                <TrendingUp size={16} style={{marginBottom: '-3px', marginRight: '5px'}}/>
                <strong>Tip:</strong> Toggle the simulation button above to test different financial scenarios.
             </div>
          </div>
        </div>

      </main>
    </div>
  );
}

export default App;