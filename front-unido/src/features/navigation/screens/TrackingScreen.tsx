import { useEffect, useState, useCallback } from "react";
import { MapPreview } from "../components/MapPreview";
import { useTracking } from "../hooks/useTracking";
import { BottomNavbar } from "../../../shared/components/layout/BottomNavbar";
import { MapPin, Edit2, Trash2 } from "lucide-react";

// Servicios mock temporales (ajustar según tu implementación real)
const trackingService = {
  createTracking: async (data: any) => {
    console.log('Crear tracking:', data);
    // Implementar llamada real a la API
  },
  updateTracking: async (id: number | string, data: any) => {
    console.log('Actualizar tracking:', id, data);
    // Implementar llamada real a la API
  },
  deleteTracking: async (id: number | string) => {
    console.log('Eliminar tracking:', id);
    // Implementar llamada real a la API
  },
};

// Utilidades de voz
const speak = (text: string): Promise<void> => {
  return new Promise((resolve) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.rate = 0.9;
      utterance.onend = () => resolve();
      window.speechSynthesis.speak(utterance);
    } else {
      resolve();
    }
  });
};

const listenCommand = (callback: (text: string) => void): void => {
  if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'es-ES';
    recognition.continuous = false;
    recognition.interimResults = false;
    
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      callback(transcript);
    };
    
    recognition.onerror = (event: any) => {
      console.error('Error en reconocimiento de voz:', event.error);
    };
    
    recognition.start();
  }
};

export const TrackingScreen = () => {
  const { tracking, reload } = useTracking();

  const [escuchandoComandos, setEscuchandoComandos] = useState(false);

  const ubicaciones = tracking.filter((t) => t.tipo === "ubicacion");

  // ===============================
  // 🧹 UTILIDADES
  // ===============================
  const formatearDireccion = useCallback((d: string) => {
    if (!d) return "Dirección no disponible";
    const partes = d.split(",");
    return partes.length >= 2
      ? `${partes[0]?.trim() || ""}, ${partes[1]?.trim() || ""}`
      : d;
  }, []);

  const extraerNumero = useCallback((texto: string) => {
    const n = texto.match(/\d+/);
    return n ? parseInt(n[0]) : null;
  }, []);

  // ===============================
  // 🔊 LEER ÚLTIMA UBICACIÓN
  // ===============================
  useEffect(() => {
    if (ubicaciones.length > 0 && ubicaciones[0]) {
      speak(
        "Última ubicación registrada: " +
          formatearDireccion(ubicaciones[0].direccion)
      );
    }
  }, [ubicaciones, formatearDireccion]);

  // ===============================
  // 📍 OBTENER UBICACIÓN REAL
  // ===============================
  const obtenerUbicacion = useCallback(() => {
    speak("Obteniendo tu ubicación actual");

    if (!navigator.geolocation) {
      speak("Tu dispositivo no soporta geolocalización");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;

        try {
          const res = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=es`
          );

          const data = await res.json();

          const direccion = `${data.street || "calle desconocida"}, ${
            data.city || data.locality || "ciudad desconocida"
          }, ${data.countryName || "país desconocido"}`;

          // Guardar ubicación
          await trackingService.createTracking({
            tipo: "ubicacion",
            direccion,
            latitud: latitude,
            longitud: longitude,
          });
          
          reload();

          // 🔊 LECTURA CLAVE
          speak("Ubicación obtenida. " + formatearDireccion(direccion));
        } catch (error) {
          console.error("Error al obtener ubicación:", error);
          speak("Error al obtener la ubicación");
        }
      },
      () => speak("No se pudo obtener tu ubicación")
    );
  }, [reload, formatearDireccion]);

  // ===============================
  // ✏️ EDITAR UBICACIÓN POR VOZ
  // ===============================
  const escucharNumeroEditar = useCallback(() => {
    listenCommand((texto: string) => {
      const numero = extraerNumero(texto);
      if (!numero || numero > ubicaciones.length) {
        speak("Número inválido");
        return;
      }

      const ubicacion = ubicaciones[numero - 1];
      
      if (!ubicacion) {
        speak("Ubicación no encontrada");
        return;
      }

      speak("Di la nueva dirección");

      listenCommand(async (nueva: string) => {
        await trackingService.updateTracking(ubicacion.id, {
          direccion: nueva,
        });
        speak("Ubicación actualizada");
        reload();
      });
    });
  }, [extraerNumero, ubicaciones, reload]);

  // ===============================
  // ❌ ELIMINAR UBICACIÓN POR VOZ
  // ===============================
  const escucharNumeroEliminar = useCallback(() => {
    listenCommand(async (texto: string) => {
      const numero = extraerNumero(texto);
      if (!numero || numero > ubicaciones.length) {
        speak("Número inválido");
        return;
      }

      const ubicacion = ubicaciones[numero - 1];
      
      if (!ubicacion) {
        speak("Ubicación no encontrada");
        return;
      }

      await trackingService.deleteTracking(ubicacion.id);
      speak("Ubicación eliminada");
      reload();
    });
  }, [extraerNumero, ubicaciones, reload]);

  // ===============================
  // 🔊 MENSAJE INICIAL
  // ===============================
  useEffect(() => {
    speak(
      "Estás en el módulo de ubicación. " +
        "Di obtener ubicación, leer ubicaciones, " +
        "editar ubicación o eliminar ubicación."
    );

    const t = setTimeout(() => setEscuchandoComandos(true), 1500);
    return () => clearTimeout(t);
  }, []);

  // ===============================
  // 🎤 LISTENER GLOBAL
  // ===============================
  useEffect(() => {
    if (!escuchandoComandos) return;

    listenCommand((texto: string) => {
      const comando = texto.toLowerCase();

      if (comando.includes("obtener ubicación") || comando.includes("obtener ubicacion")) {
        obtenerUbicacion();
        return;
      }

      if (comando.includes("leer ubicaciones")) {
        ubicaciones.forEach((u, i) =>
          speak(
            `Ubicación ${i + 1}: ${formatearDireccion(u.direccion)}`
          )
        );
        return;
      }

      if (comando.includes("editar ubicación") || comando.includes("editar ubicacion")) {
        speak("Di el número de la ubicación");
        escucharNumeroEditar();
        return;
      }

      if (comando.includes("eliminar ubicación") || comando.includes("eliminar ubicacion")) {
        speak("Di el número de la ubicación");
        escucharNumeroEliminar();
        return;
      }

      // ❗ no hablar si no coincide
    });
  }, [
    escuchandoComandos,
    obtenerUbicacion,
    escucharNumeroEditar,
    escucharNumeroEliminar,
    ubicaciones,
    formatearDireccion,
  ]);

  // ===============================
  // 🖼️ UI
  // ===============================
  return (
    <div className="bg-app-dark min-h-screen pb-28">
      <header className="openblind-header-clean">
        <h1>OpenBlind</h1>
        <p className="subtitle">Ubicación actual</p>
      </header>

      <main className="dashboard-container">
        <div className="info-card">
          <button className="btn-primary" onClick={obtenerUbicacion}>
            <MapPin size={22} /> Obtener ubicación
          </button>
        </div>

        {ubicaciones.map((u, i) => (
          <div key={u.id} className="route-card">
            <strong>
              {i + 1}. {formatearDireccion(u.direccion)}
            </strong>

            <MapPreview address={u.direccion} />

            <div className="actions-row">
              <button
                className="btn-secondary"
                onClick={() => escucharNumeroEditar()}
              >
                <Edit2 size={18} /> Editar
              </button>

              <button
                className="btn-delete"
                onClick={async () => {
                  await trackingService.deleteTracking(u.id);
                  reload();
                }}
              >
                <Trash2 size={18} /> Eliminar
              </button>
            </div>
          </div>
        ))}
      </main>

      <BottomNavbar />
    </div>
  );
};