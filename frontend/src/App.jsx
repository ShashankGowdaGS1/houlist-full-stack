import { Routes, Route } from "react-router-dom";
import { useLocation } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Preloader from "./components/ui/Preloader";
import PreloaderOne from "./components/ui/PreloaderOne";

import ScrollToTop from "./components/ui/ScrollToTop";

import Home from "./pages/Home";
import About from "./pages/About";
import FAQ from "./pages/FAQ";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Property from "./pages/Property";

import AdminLogin from "./pages/AdminLogin";
import AdminRoute from "./components/auth/AdminRoute";
import AdminDashboard from "./pages/AdminDashboard";

// ✅ IMPORT ADD PROPERTY
import AddProperty from "./components/admin/AddProperty";

function App() {
  const location = useLocation();

  // Check if current page is admin
  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <>
      <PreloaderOne />
      <ScrollToTop />

      {/* Hide Navbar on admin pages */}
      {!isAdminPage && <Navbar />}

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/property" element={<Property />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/services" element={<Services />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />

        {/* Admin Login */}
        <Route path="/admin-login" element={<AdminLogin />} />

        {/* Admin Dashboard */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        {/* ✅ ADD PROPERTY ROUTE */}
        <Route
          path="/admin/add-property"
          element={
            <AdminRoute>
              <AddProperty />
            </AdminRoute>
          }
        />
      </Routes>

      {/* Hide Footer on admin pages */}
      {!isAdminPage && <Footer />}
    </>
  );
}

export default App;