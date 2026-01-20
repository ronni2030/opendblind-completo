import { useEffect, useState, useCallback } from "react";
import { MapPreview } from "../components/MapPreview";
import { useTracking } from "../hooks/useTracking";
import { BottomNavbar } from "../../../shared/components/layout/BottomNavbar";
import { Mic, Edit2, Trash2 } from "lucide-react";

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

// Servicios de tracking
const trackingService = {
  saveNavegacion: async (direccion: string) => {
    console.log('Guardar navegación:', direccion);
    // Implementar llamada real a la API
  },
  updateTracking: async (id: number | string, direccion: string) => {
    console.log('Actualizar tracking:', id, direccion);
    // Implementar llamada real a la API
  },
  deleteTracking: async (id: number | string) => {
    console.log('Eliminar tracking:', id);
    // Implementar llamada real a la API
  },
};

export const NavigationScreen = () => {
  const { tracking, reload } = useTracking();

  const [direccionActual, setDireccionActual] = useState("");
  const [escuchandoComandos, setEscuchandoComandos] = useState(false);

  const rutas = tracking.filter((t) => t.tipo === "navegacion");

  // ===============================
  // 🧹 UTILIDADES
  // ===============================
  const limpiarTexto = useCallback((t: string) => {
    return t
      .toLowerCase()
      .replace("llévame a", "")
      .replace("llevame a", "")
      .trim();
  }, []);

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
  // 🔊 LEER ÚLTIMA RUTA AL ENTRAR
  // ===============================
  useEffect(() => {
    if (rutas.length > 0 && rutas[0]) {
      speak(
        "Última ruta guardada: " +
          formatearDireccion(rutas[0].direccion)
      );
    }
  }, [rutas, formatearDireccion]);

  // ===============================
  // 🌍 BUSCAR Y GUARDAR DESTINO
  // ===============================
  const buscarYGuardarDestino = useCallback(
    async (destino: string) => {
      try {
        speak("Buscando dirección");

        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
            destino
          )}&format=json&limit=1`,
          {
            headers: {
              "User-Agent": "OpenBlindApp/1.0",
              "Accept-Language": "es",
            },
          }
        );

        const data = await res.json();

        if (!data || data.length === 0) {
          speak("No encontré ese lugar");
          return;
        }

        const direccion = data[0].display_name;

        setDireccionActual(direccion);
        await trackingService.saveNavegacion(direccion);
        await reload();

        // 🔊 LECTURA FINAL (Y TERMINA AQUÍ)
        speak("Ruta obtenida. " + formatearDireccion(direccion));
      } catch (error) {
        console.error("Error al buscar dirección:", error);
        speak("Ocurrió un error al buscar la dirección");
      }
    },
    [reload, formatearDireccion]
  );

  // ===============================
  // 🔊 LEER TODAS LAS RUTAS
  // ===============================
  const leerRutas = useCallback(() => {
    if (rutas.length === 0) {
      speak("No tienes rutas guardadas");
      return;
    }

    rutas.forEach((ruta, index) => {
      speak(
        `Ruta ${index + 1}: ${formatearDireccion(ruta.direccion)}`
      );
    });
  }, [rutas, formatearDireccion]);

  // ===============================
  // ✏️ EDITAR POR VOZ
  // ===============================
  const escucharNumeroEditar = useCallback(() => {
    listenCommand((texto: string) => {
      const numero = extraerNumero(texto);
      if (!numero || numero > rutas.length) {
        speak("Número inválido");
        return;
      }

      const ruta = rutas[numero - 1];
      
      if (!ruta) {
        speak("Ruta no encontrada");
        return;
      }

      speak("Di la nueva dirección");

      listenCommand(async (nueva: string) => {
        await trackingService.updateTracking(ruta.id, nueva);
        speak("Ruta actualizada");
        reload();
      });
    });
  }, [extraerNumero, rutas, reload]);

  // ===============================
  // ❌ ELIMINAR POR VOZ
  // ===============================
  const escucharNumeroEliminar = useCallback(() => {
    listenCommand(async (texto: string) => {
      const numero = extraerNumero(texto);
      if (!numero || numero > rutas.length) {
        speak("Número inválido");
        return;
      }

      const ruta = rutas[numero - 1];
      
      if (!ruta) {
        speak("Ruta no encontrada");
        return;
      }

      await trackingService.deleteTracking(ruta.id);
      speak("Ruta eliminada");
      reload();
    });
  }, [extraerNumero, rutas, reload]);

  // ===============================
  // 🔊 MENSAJE INICIAL
  // ===============================
  useEffect(() => {
    speak(
      "Estás en navegación. Di llévame a seguido del lugar, " +
        "leer rutas, editar ruta o eliminar ruta."
    );

    const t = setTimeout(() => setEscuchandoComandos(true), 1500);
    return () => clearTimeout(t);
  }, []);

  // ===============================
  // 🎤 LISTENER GLOBAL (SIN MENSAJE EXTRA)
  // ===============================
  useEffect(() => {
    if (!escuchandoComandos) return;

    listenCommand((texto: string) => {
      const comando = texto.toLowerCase();

      if (comando.includes("leer rutas")) {
        leerRutas();
        return;
      }

      if (comando.includes("editar ruta")) {
        speak("Di el número de la ruta");
        escucharNumeroEditar();
        return;
      }

      if (comando.includes("eliminar ruta")) {
        speak("Di el número de la ruta");
        escucharNumeroEliminar();
        return;
      }

      if (comando.includes("llévame a") || comando.includes("llevame a")) {
        buscarYGuardarDestino(limpiarTexto(comando));
        return;
      }

      // ❗ NO decir nada si no coincide
    });
  }, [
    escuchandoComandos,
    leerRutas,
    escucharNumeroEditar,
    escucharNumeroEliminar,
    limpiarTexto,
    buscarYGuardarDestino,
  ]);

  // ===============================
  // 🎤 BOTÓN MANUAL
  // ===============================
  const escucharDestino = () => {
    speak("Te escucho");

    listenCommand((texto: string) => {
      buscarYGuardarDestino(limpiarTexto(texto));
    });
  };

  return (
    <div className="bg-app-dark min-h-screen pb-28">
      <header className="openblind-header-clean">
        <h1>OpenBlind</h1>
        <p className="subtitle">Navegación por voz</p>
      </header>

      <main className="dashboard-container">
        <div className="info-card">
          <button className="btn-primary" onClick={escucharDestino}>
            <Mic size={22} /> Llévame a un lugar
          </button>
        </div>

        {direccionActual && (
          <div className="info-card">
            <p>{formatearDireccion(direccionActual)}</p>
            <MapPreview address={direccionActual} />
          </div>
        )}

        {rutas.map((ruta, index) => (
          <div key={ruta.id} className="route-card">
            <strong>
              {index + 1}. {formatearDireccion(ruta.direccion)}
            </strong>

            <MapPreview address={ruta.direccion} />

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
                  await trackingService.deleteTracking(ruta.id);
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