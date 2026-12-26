import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';
import Layout from './components/Layout';
import Home from './Pages/Home';
import Menu from './Pages/Menu';
import Reservation from './Pages/Reservation';

const router = createBrowserRouter([
  { element: <Layout />, children: [
    { path: '/', element: <Home /> },
    { path: '/menu', element: <Menu /> },
    { path: '/reserve', element: <Reservation /> },
  ] },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><RouterProvider router={router} /></React.StrictMode>
);
