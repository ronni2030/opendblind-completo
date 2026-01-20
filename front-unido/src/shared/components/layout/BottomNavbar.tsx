import { NavLink } from "react-router-dom";
import { Home, Navigation, MapPin, Settings } from "lucide-react";

export const BottomNavbar = () => {
  return (
    <nav className="bottom-navbar">
      <NavLink to="/" className="nav-item">
        <Home />
        <span>Inicio</span>
      </NavLink>

      <NavLink to="/guia" className="nav-item">
        <Navigation />
        <span>Guía</span>
      </NavLink>

      <NavLink to="/ubicacion" className="nav-item">
        <MapPin />
        <span>Ubicación</span>
      </NavLink>

      <NavLink to="/ajustes" className="nav-item">
        <Settings />
        <span>Ajustes</span>
      </NavLink>
    </nav>
  );
};