import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Mic, MapPin } from "lucide-react";
import { speak } from "../../../shared/utils/voiceUtils";
import { BottomNavbar } from "../../../shared/components/layout/BottomNavbar";

export const HomeScreen = () => {
  const navigate = useNavigate();

  // 🔊 Habla automáticamente (accesibilidad)
  useEffect(() => {
    speak(
      "Bienvenido a OpenBlind. " +
      "Di ubicación para saber dónde estás, " +
      "o di guía para iniciar navegación."
    );
  }, []);

  // 🎤 Comandos de voz
  const comandoVoz = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      speak("Tu navegador no soporta reconocimiento de voz");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'es-ES';
    recognition.continuous = false;

    recognition.onresult = async (event: any) => {
      const texto = event.results[0][0].transcript.toLowerCase();
      
      if (texto.includes("ubicación")) {
        speak("Abriendo módulo de ubicación");
        navigate("/ubicacion");
      } else if (
        texto.includes("guía") ||
        texto.includes("navegación")
      ) {
        speak("Abriendo módulo de navegación");
        navigate("/guia");
      } else {
        speak("No entendí el comando");
      }
    };

    recognition.onerror = (event: any) => {
      console.error("Error en reconocimiento de voz:", event.error);
      speak("Hubo un error con el reconocimiento de voz");
    };

    recognition.start();
  };

  return (
    <div className="screen">
      <h1 className="title">OpenBlind</h1>

      <button
        className="btn-primary"
        onClick={() => navigate("/ubicacion")}
      >
        <MapPin size={24} />
        Obtener ubicación
      </button>

      <button
        className="btn-primary"
        onClick={comandoVoz}
      >
        <Mic size={24} />
        Llévame a un lugar
      </button>

      <BottomNavbar />
    </div>
  );
};