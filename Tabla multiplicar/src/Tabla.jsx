import React, { useState } from 'react';

const TablaDeMultiplicar = () => {
  const [num1, setNumero1] = useState('');
  const [num2, setNumero2] = useState('');
  const [tabla, setTabla] = useState([]);

  const generarTabla = () => {
    const tablaGenerada = [];
    
    if (num1 > 0 && num2 > 0) {
      for (let i = 1; i <= num2; i++) {
        tablaGenerada.push(`${num1} x ${i} = ${num1 * i}`);
      }
      setTabla(tablaGenerada);
    } else {
      alert("Por favor, ingrese números positivos.");
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>Generar Tabla de Multiplicar</h2>
      
      <div style={{ marginBottom: '10px' }}>
        <label>
          Número 1: 
          <input 
            type="number" 
            value={num1} 
            onChange={(e) => setNumero1(Number(e.target.value))}
            style={{ marginLeft: '10px' }}
          />
        </label>
      </div>
      
      <div style={{ marginBottom: '10px' }}>
        <label>
          Número 2: 
          <input 
            type="number" 
            value={num2} 
            onChange={(e) => setNumero2(Number(e.target.value))}
            style={{ marginLeft: '10px' }}
          />
        </label>
      </div>
      
      <button onClick={generarTabla}>Generar Tabla</button>
      
      {tabla.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h3>Tabla de Multiplicar de {num1}</h3>
          <ul>
            {tabla.map((linea, index) => (
              <li key={index}>{linea}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default TablaDeMultiplicar;
