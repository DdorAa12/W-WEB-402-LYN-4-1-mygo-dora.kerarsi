import React, { useState, useEffect } from 'react';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import Login from './Composants/Login.js';
import Room from './Composants/Room.js';
import Comp from './Composants/Comp.js';

import './style/index.scss';


function App() {
  const [isAuth, setIsAuth] = useState(() => {
    return localStorage.getItem('isAuthenticated') === 'true';
  });


  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
    if (isAuth !== isAuthenticated) {
      setIsAuth(isAuthenticated);
    }
  }, [isAuth]);

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Login setIsAuth={setIsAuth} />
    },
    {
      path: '/rooms',
      element: <Comp />
    },
   {
      path: '/tailwind',
      element: (
        <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-blue-500 to-purple-600">
          <h1 className="text-5xl font-bold text-white">Hello Tailwind 🚀</h1>
          <p className="mt-4 text-lg text-white/80">
            Test réussi avec Tailwind 🎉
          </p>
          <button className="mt-6 px-6 py-3 rounded-xl bg-white text-blue-600 font-semibold shadow hover:scale-105 transition">
            Bouton Tailwind
          </button>
        </div>
      )
    }
  ]);

  return <RouterProvider router={router} />;
}

export default App;
