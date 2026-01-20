/**
 * OpenBlind Admin - Aplicación Principal
 * Estructura Modular Funcional (Feature-Sliced Design Simplificado)
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from '@shared/components'

// Modules - Screens
import DashboardScreen from '@modules/dashboard/screens/DashboardScreen'
import IncidenciasScreen from '@modules/incidencias/screens/IncidenciasScreen'
import SoporteScreen from '@modules/soporte/screens/SoporteScreen'
import ConfigAccesibilidadScreen from '@modules/configuracion/screens/ConfigAccesibilidadScreen'
import ConfigNavegacionScreen from '@modules/configuracion/screens/ConfigNavegacionScreen'
import ConfigPrivacidadScreen from '@modules/configuracion/screens/ConfigPrivacidadScreen'
import ConfigTarjetaID from "@modules/configuracion/screens/IDCardConfigScreen";
import ConfigNotificaciones from '@modules/configuracion/screens/NotificationsConfigScreen'
import UsuariosScreen from '@modules/usuarios/screens/UsuariosScreen'
import LugaresScreen from '@modules/lugares/screens/LugaresScreen'
import ContactosScreen from '@modules/contactos/screens/ContactosScreen'
import NavegacionScreen from '@modules/navegacion/screens/NavegacionScreen'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />

          <Route path="dashboard" element={<DashboardScreen />} />

          <Route path="usuarios" element={<UsuariosScreen />} />
          <Route path="lugares" element={<LugaresScreen />} />
          <Route path="contactos" element={<ContactosScreen />} />
          <Route path="navegacion" element={<NavegacionScreen />} />

          <Route path="incidencias" element={<IncidenciasScreen />} />
          <Route path="soporte" element={<SoporteScreen />} />

          <Route path="configuracion">
            <Route path="accesibilidad" element={<ConfigAccesibilidadScreen />} />
            <Route path="navegacion" element={<ConfigNavegacionScreen />} />
            <Route path="privacidad" element={<ConfigPrivacidadScreen />} />
          </Route>

          <Route path="config">
            <Route path="tarjetaID" element={<ConfigTarjetaID />} />
            <Route path="notificaciones" element={<ConfigNotificaciones />} />
          </Route>
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
