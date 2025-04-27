import React, { useState } from 'react';
import Swal from 'sweetalert2';

function SelectorComponent() {
  const [color, setColor] = useState('#ffffff'); // Color inicial blanco
  const [history, setHistory] = useState([]); // Historial de colores seleccionados

  const handleColorChange = (event) => {
    setColor(event.target.value);
  };

  const handleAccept = () => {
    // Guardar el color actual en el historial si no existe ya
    if (!history.includes(color)) {
      setHistory(prev => [...prev, color].slice(-6)); // Mantener solo los últimos 6 colores
    }
    
    // Uso de SweetAlert2
    Swal.fire({
      title: '¡Color seleccionado!',
      text: `Has elegido el código de color: ${color}`,
      icon: 'success',
      confirmButtonText: 'OK',
      confirmButtonColor: '#3085d6',
      background: '#f8f9fa',
      customClass: {
        popup: 'rounded-lg',
        title: 'text-gray-800',
        content: 'text-gray-700'
      }
    });
  };

  return (
    <div className="bg-gray-100 p-8 rounded-lg shadow-lg max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Selector de Color</h2>
      
      <div className="flex flex-col md:flex-row gap-6 mb-6">
        {/* Columna izquierda: selector y botón */}
        <div className="flex-1">
          <label htmlFor="colorPicker" className="block text-gray-700 font-medium mb-2">
            Selecciona un color:
          </label>
          <input
            type="color"
            id="colorPicker"
            className="w-full h-12 rounded-md shadow-sm border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 cursor-pointer mb-4"
            value={color}
            onChange={handleColorChange}
          />
          
          <button 
            onClick={handleAccept}
            className="w-full px-4 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors shadow-md rounded-md"
          >
            Aceptar Color
          </button>
        </div>
        
        {/* Columna derecha: muestra de color */}
        <div className="flex-1 flex flex-col items-center justify-center">
          <div
            className="w-32 h-32 rounded-lg shadow-lg transition-all duration-300"
            style={{ backgroundColor: color }}
          ></div>
          <p className="mt-4 text-gray-700">Color: <span className="font-bold">{color}</span></p>
        </div>
      </div>
      
      {history.length > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-200">
          <h3 className="text-lg font-medium mb-2 text-gray-700">Colores recientes:</h3>
          <div className="flex flex-wrap gap-2">
            {history.map((savedColor, index) => (
              <div 
                key={index}
                className="w-10 h-10 rounded-md shadow cursor-pointer border border-gray-300 transition-transform hover:scale-110"
                style={{ backgroundColor: savedColor }}
                onClick={() => setColor(savedColor)}
                title={savedColor}
              ></div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default SelectorComponent;