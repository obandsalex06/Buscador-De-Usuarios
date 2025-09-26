import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showModal, setShowModal] = useState(false);

  const { login, logout, user } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Si intenta registrarse como admin, mostramos modal de error
    if (username.toLowerCase() === "admin") {
      setShowModal(true);
      return;
    }

    login(username, password);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 py-10">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full sm:w-96">
        <h2 className="text-3xl font-semibold text-center text-indigo-600 mb-6">
          Iniciar Sesión
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div>
            <label className="block text-gray-700 font-medium" htmlFor="username">
              Nombre de usuario:
            </label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full mt-2 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              type="text"
              id="username"
              placeholder="Ingresa tu nombre de usuario"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium" htmlFor="password">
              Contraseña:
            </label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-2 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              type="password"
              id="password"
              placeholder="Ingresa tu contraseña"
            />
          </div>

          <button
            className="mt-4 bg-indigo-600 text-white p-3 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            type="submit"
          >
            Iniciar sesión
          </button>

          {user && (
            <button
              onClick={logout}
              type="button"
              className="mt-4 bg-red-500 text-white p-3 rounded-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400"
            >
              Cerrar sesión
            </button>
          )}
        </form>

        {/* Modal de error */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center max-w-xs w-full">
              <h3 className="text-xl font-semibold text-red-600 mb-4">Error</h3>
              <p className="text-gray-700">No se puede registrar como admin.</p>
              <button
                onClick={() => setShowModal(false)}
                className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              >
                Cerrar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
