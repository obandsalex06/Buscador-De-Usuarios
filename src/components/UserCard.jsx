import { useState } from "react";

export default function Card({ usuario }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Card */}
      <div
        onClick={() => setOpen(true)}
        className="bg-white shadow-lg rounded-2xl p-5 text-center w-72 cursor-pointer 
                   hover:shadow-2xl hover:scale-105 transform transition-all duration-300"
      >
        <img
          className="w-24 h-24 rounded-full mx-auto border-4 border-indigo-500"
          src={usuario.foto}
          alt={usuario.nombre}
        />
        <h1 className="text-gray-800 font-semibold mt-3">
          {usuario.nombre} {usuario.apellidos}
        </h1>
        <p className="text-gray-500 mt-1 italic">{usuario.perfil}</p>
      </div>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50">
          <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-lg w-full relative">
            {/* Botón cerrar */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-red-600 transition"
            >
              ✕
            </button>

            <div className="text-center">
              <img
                className="w-32 h-32 rounded-full mx-auto border-6 border-indigo-600 shadow-xl"
                src={usuario.foto}
                alt={usuario.nombre}
              />
              <h2 className="text-3xl font-semibold mt-5 text-gray-800">
                {usuario.nombre} {usuario.apellidos}
              </h2>
              <p className="text-indigo-600 font-medium mt-2">{usuario.correo}</p>
              <p className="text-gray-700 mt-4">{usuario.perfil}</p>
              <p className="text-gray-600 mt-2 italic">
                <strong>Intereses:</strong> {usuario.intereses}
              </p>
            </div>

            {/* Footer */}
            <div className="mt-8 flex justify-center">
              <button
                onClick={() => setOpen(false)}
                className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 transition-all duration-300"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
