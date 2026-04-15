// ============================================
// App.jsx - Componente raíz de CodeSoft
// ============================================
// Configura el router, providers, y layout principal.

import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { HelmetProvider } from "react-helmet-async"
import { Toaster } from "react-hot-toast"

import Navbar from "./components/layout/Navbar"
import Footer from "./components/layout/Footer"
import ScrollToTop from "./components/utils/ScrollToTop"
import { Outlet } from "react-router-dom"

import Home from "./pages/publico/Home"
import About from "./pages/publico/About"
import Contact from "./pages/publico/Contact"
import Services from "./pages/publico/Services"
import Projects from "./pages/publico/Projects"
import AdminLogin from "./pages/Admin/Login"
import AdminDashboard from "./pages/Admin/DashboardAdmin"
import AdminLayout from "./components/admin/AdminLayout"
import Dashboard from "./pages/Admin/Dashboard"
import Clientes from "./pages/Admin/Clientes"
import Servicios from "./pages/Admin/Servicios"
import Proyectos from "./pages/Admin/Proyectos"
import Cotizaciones from "./pages/Admin/Cotizaciones"
import Mensajes from "./pages/Admin/Mensajes"
import Tickets from "./pages/Admin/Tickets"
import Blog from "./pages/Admin/Blog"
import Configuracion from "./pages/Admin/Configuracion"
import Tecnologias from "./pages/Admin/Tecnologias"

// Service Pages
import DesarrolloWeb from "./pages/servicios/DesarrolloWeb"
import AplicacionesMoviles from "./pages/servicios/AplicacionesMoviles"
import SoftwareMedida from "./pages/servicios/SoftwareMedida"
import Ecommerce from "./pages/servicios/Ecommerce"
import DisenoUIUX from "./pages/servicios/DisenoUIUX"
import MantenimientoSoporte from "./pages/servicios/MantenimientoSoporte"
import ConsultoriaTI from "./pages/servicios/ConsultoriaTI"
import SEOPosicionamiento from "./pages/servicios/SEOPosicionamiento"
import DashboardCliente from "./pages/cliente/DashboardCliente"
import Login from "./pages/login_Registro/Login"
import Register from "./pages/login_Registro/Register"

const PublicLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};

function App() {
  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        {/* Toaster para notificaciones */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: { background: '#1a202c', color: '#e2e8f0', border: '1px solid #2d3748' }
          }}
        />

        <Routes>
          {/* Rutas públicas con Navbar y Footer */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/nosotros" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/servicios" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/contacto" element={<Contact />} />
            <Route path="/proyectos" element={<Projects />} />
            
            {/* Individual Service Routes */}
            <Route path="/servicios/desarrollo-web" element={<DesarrolloWeb />} />
            <Route path="/servicios/aplicaciones-moviles" element={<AplicacionesMoviles />} />
            <Route path="/servicios/software-a-medida" element={<SoftwareMedida />} />
            <Route path="/servicios/ecommerce" element={<Ecommerce />} />
            <Route path="/servicios/tiendas-en-linea" element={<Ecommerce />} />
            <Route path="/servicios/diseno-ui-ux" element={<DisenoUIUX />} />
            <Route path="/servicios/mantenimiento-soporte" element={<MantenimientoSoporte />} />
            <Route path="/servicios/mantenimiento-y-soporte" element={<MantenimientoSoporte />} />
            <Route path="/servicios/consultoria-ti" element={<ConsultoriaTI />} />
            <Route path="/servicios/seo-posicionamiento" element={<SEOPosicionamiento />} />
          </Route>

          {/* Auth Routes sin Navbar/Footer */}
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Register />} />
          
          {/* Dashboard Cliente con Navbar/Footer */}
          <Route element={<PublicLayout />}>
            <Route path="/dashboard/cliente" element={<DashboardCliente />} />
          </Route>
          
          {/* Admin Routes con Layout propio (sin Navbar/Footer) */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="clientes" element={<Clientes />} />
            <Route path="servicios" element={<Servicios />} />
            <Route path="proyectos" element={<Proyectos />} />
            <Route path="cotizaciones" element={<Cotizaciones />} />
            <Route path="mensajes" element={<Mensajes />} />
            <Route path="tickets" element={<Tickets />} />
            <Route path="blog" element={<Blog />} />
            <Route path="configuracion" element={<Configuracion />} />
            <Route path="tecnologias" element={<Tecnologias />} />
          </Route>
          
          {/* Legacy Admin Routes (redirect to new admin) */}
          <Route path="/admin/dashboard" element={<AdminLayout><Dashboard /></AdminLayout>} />
          <Route path="/dashboard/administrador" element={<AdminLayout><Dashboard /></AdminLayout>} />
          
          {/* Legacy Admin Routes */}
          <Route path="/Admin/Login" element={<AdminLogin />} />
          <Route path="/Admin/Dashboard" element={<AdminDashboard />} />
          
          <Route path="*" element={<Home />} />
        </Routes>
      </Router>
    </HelmetProvider>
  )
}

export default App
