// src/data/mockData.js

export const UMBRAL_RENTABILIDAD = 15000;

// ESCENARIO 1: CRISIS (El que ya teníamos)
export const scenarioCrisis = {
  ventasDia: 1250,
  ventasSemana: 9500,
  ventasMes: 11200, 
  historialVentas: [
    { mes: 'Jun', venta: 18000 },
    { mes: 'Jul', venta: 22000 },
    { mes: 'Ago', venta: 16500 },
    { mes: 'Sep', venta: 14000 },
    { mes: 'Oct', venta: 12000 },
    { mes: 'Nov', venta: 11200 },
  ],
};

// ESCENARIO 2: ÉXITO (El nuevo)
export const scenarioSuccess = {
  ventasDia: 4500, // Mucho más alto
  ventasSemana: 28000,
  ventasMes: 45000,
  historialVentas: [
    { mes: 'Jun', venta: 14000 },
    { mes: 'Jul', venta: 15500 },
    { mes: 'Ago', venta: 18000 },
    { mes: 'Sep', venta: 25000 },
    { mes: 'Oct', venta: 38000 }, // Crecimiento explosivo
    { mes: 'Nov', venta: 45000 }, // Superando todo
  ],
};