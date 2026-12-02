import React, { useState, useEffect } from 'react';
import ECOE from './ECOE';
import Login from './Login';

const API_URL = 'https://script.google.com/macros/s/AKfycbyMRjxUcDcPx9mV-oKAEs7YUdaUxAgGyPqeYHbgySX00H4cc6petmnI6FM5p7Z2SiCSTA/exec';
const STORAGE_KEY = 'ecoe_enfermeria_user';

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem(STORAGE_KEY);
      if (!savedUser) return;

      const parsedUser = JSON.parse(savedUser);
      if (!parsedUser) return;

      const usuario = parsedUser.usuario || parsedUser.USUARIO || '';
      const nombre = parsedUser.nombre || parsedUser.NOMBRE || usuario || '';
      const estacion = parsedUser.estacion || parsedUser.ESTACION || '';
      const rol = parsedUser.rol || parsedUser.ROL || '';

      const isAdmin =
        parsedUser.isAdmin === true ||
        estacion.toString().trim().toUpperCase() === 'ACCESO TOTAL' ||
        usuario.toString().trim().toUpperCase() === 'ADMIN' ||
        rol.toString().trim().toLowerCase() === 'admin' ||
        rol.toString().trim().toLowerCase() === 'administrador';

      const usuarioNormalizado = {
        usuario,
        nombre,
        rol: isAdmin ? 'admin' : (rol || 'evaluador'),
        estacion,
        isAdmin
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(usuarioNormalizado));
      setUser(usuarioNormalizado);
    } catch (error) {
      console.error('Error al recuperar la sesión:', error);
      localStorage.removeItem(STORAGE_KEY);
      setUser(null);
    }
  }, []);

  if (!user) {
    return (
      <Login
        apiUrl={API_URL}
        onLoginSuccess={(userData) => {
          if (!userData) return;

          const usuario = userData.usuario || userData.USUARIO || '';
          const nombre = userData.nombre || userData.NOMBRE || usuario || '';
          const estacion = userData.estacion || userData.ESTACION || '';
          const rol = userData.rol || userData.ROL || '';

          const isAdmin =
            userData.isAdmin === true ||
            estacion.toString().trim().toUpperCase() === 'ACCESO TOTAL' ||
            usuario.toString().trim().toUpperCase() === 'ADMIN' ||
            rol.toString().trim().toLowerCase() === 'admin' ||
            rol.toString().trim().toLowerCase() === 'administrador';

          const usuarioNormalizado = {
            usuario,
            nombre,
            rol: isAdmin ? 'admin' : (rol || 'evaluador'),
            estacion,
            isAdmin
          };

          localStorage.setItem(STORAGE_KEY, JSON.stringify(usuarioNormalizado));
          setUser(usuarioNormalizado);
        }}
      />
    );
  }

  const isAdmin =
    user.isAdmin === true ||
    user.estacion?.toString().trim().toUpperCase() === 'ACCESO TOTAL' ||
    user.usuario?.toString().trim().toUpperCase() === 'ADMIN' ||
    user.rol?.toString().trim().toLowerCase() === 'admin' ||
    user.rol?.toString().trim().toLowerCase() === 'administrador';

  const cerrarSesion = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6 border-t-4 border-t-blue-900">
          <div className="text-center md:text-left">
            <h1 className="text-2xl font-bold text-blue-950">
              Sistema ECOE - Enfermería
            </h1>
            <p className="text-slate-500 text-sm mt-0.5">
              UNVM Humanas
            </p>
            <p className="text-xs font-semibold text-blue-800 mt-1">
              Usuario: {user.usuario}
              {isAdmin
                ? ' (Acceso Total)'
                : ` | Estación Asignada: ${user.estacion}`}
            </p>
          </div>

          <div className="flex justify-center my-2 md:my-0">
            <img
              src="/Membrete-UNVMHumanas.png"
              alt="Membrete UNVM Humanas"
              className="h-16 md:h-20 w-auto object-contain"
            />
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={cerrarSesion}
              className="px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-xl text-xs font-bold transition-all border border-red-200 cursor-pointer"
              title="Cerrar sesión"
            >
              Salir
            </button>
          </div>
        </div>

        <ECOE user={user} />
      </div>
    </div>
  );
}