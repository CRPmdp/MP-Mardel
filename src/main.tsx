// ==========================================
// 1. LIBRERÍAS EXTERNAS (node_modules)
// ==========================================
import React from "react";
import ReactDOM from "react-dom/client";
import { createHashRouter, RouterProvider } from "react-router-dom";

// ==========================================
// 2. ESTILOS GLOBALES
// ==========================================
import "./index.css";

// ==========================================
// 3. ESTRUCTURA Y RUTAS BASE
// ==========================================
import Root from "./routes/Root";
import App from "./App";

// ==========================================
// 4. MAIN PÁGINAS (En PascalCase)
// ==========================================
// Bloque Denuncias
import DenunciaForm from "./features/denuncias/DenunciaForm/DenunciaForm";
import Denuncias from "./features/denuncias/Denuncias";
import Terminos from "./features/denuncias/Terminos/Terminos";

// Bloque Reportes
import Reportes from "./features/reportes/Reportes";
import ReporteCero from "./features/reportes/ReporteCero";

// Bloque Investigaciones
import Investigaciones from "./features/investigaciones/Investigaciones";
import TodasInvestigaciones from "./features/investigaciones/TodasInvest/TodasInvestigaciones";
import Investigacion from "./features/investigaciones/Investigacion/Investigacion";
import Autorxs from "./features/investigaciones/Autorxs/Autorxs";
import FichaAutorxs from "./features/investigaciones/Autorxs/FichaAutorxs";

// Bloque Recursos
import Recursos from "./features/recursero/Recursero";
import Recurso from "./features/recursero/Recursos/Recursos";
import Organizate from "./features/recursero/Recursos/Organizate";

// Bloque Institucional y Otros
import Nosotrxs from "./components/Nosotrxs/Nosotrxs";
import Menu from "./components/Menu/Menu";
import GatilloFacil from "./features/gatilloFacil/GatilloFacil";
import Ficha from "./features/Fichas/Ficha";

// NotFound
import NotFound from "./components/NotFound/NotFound";

// ==========================================
// CONFIGURACIÓN DE ENRUTAMIENTO (HashRouter)
// ==========================================
const router = createHashRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { path: "/", element: <App /> },
      { path: "/denuncias", element: <Denuncias /> },
      // { path: "/form-denuncia", element: <DenunciaForm /> },
      { path: "/terminos-y-condiciones", element: <Terminos /> },
      { path: "/recursos", element: <Recursos /> },
      { path: "/organizate", element: <Organizate /> },
      { path: "/nosotrxs", element: <Nosotrxs /> },
      { path: "/menu", element: <Menu /> },
      { path: "/letalidad", element: <GatilloFacil /> },
      { path: "/recursos/:dominio", element: <Recurso /> },

      // 👇 RUTAS DE REPORTES — antes del comodín
      { path: "/reportes", element: <Reportes /> },
      { path: "/reporte-cero", element: <ReporteCero /> },

      // 👇 Rutas dinámicas
      { path: "/ficha/:Contador", element: <Ficha /> },

      // 👇 404 — SIEMPRE al final de todo
      { path: "*", element: <NotFound /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);