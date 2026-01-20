import { useState, useEffect } from 'react'; // 👈 1. Importar hooks
import { Routes, Route } from 'react-router-dom';
import { VoiceNavigationProvider } from './shared/contexts/VoiceNavigationContext';
import { BottomNav } from './shared/components/navigation/BottomNav';
import HomePage from './pages/HomePage';
import NavigationPage from './pages/NavigationPage';
import LocationPage from './pages/LocationPage';
import PlacesPage from './pages/PlacesPage';
import EmergencyContactsPage from './pages/EmergencyContactsPage';
import IncidentsPage from './pages/IncidentsPage';
import SupportPage from './pages/SupportPage';
import HistoryPage from './pages/HistoryPage';
import IDCardPage from './pages/IDCardPage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';
import PrivacyNotificationsPage from './pages/PrivacyNotificationsPage';

// 👇 2. Importar tu nuevo componente Splash
import { SplashScreen } from './shared/components/ui/SplashScreen';

function App() {
  // 👇 3. Crear estado para controlar la carga
  const [isLoading, setIsLoading] = useState(true);

  // 👇 4. Efecto para quitar el splash después de 2.5 segundos
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500); // Tiempo en milisegundos (2.5 segundos)

    return () => clearTimeout(timer);
  }, []);

  // 👇 5. Si está cargando, mostramos SOLO el Splash
  if (isLoading) {
    return <SplashScreen />;
  }

  // 👇 6. Si ya cargó, mostramos la App normal
  return (
    <VoiceNavigationProvider>
      <div className="pb-16 fade-in-up"> {/* Agregué fade-in-up para que la app entre suave */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/navigation" element={<NavigationPage />} />
          <Route path="/location" element={<LocationPage />} />
          <Route path="/places" element={<PlacesPage />} />
          <Route path="/emergency-contacts" element={<EmergencyContactsPage />} />
          <Route path="/incidents" element={<IncidentsPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/view-card" element={<IDCardPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/privacy-notifications" element={<PrivacyNotificationsPage />} />
        </Routes>
        <BottomNav />
      </div>
    </VoiceNavigationProvider>
  );
}

export default App;