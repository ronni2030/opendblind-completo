import { speak } from "../../../shared/utils/voiceUtils";

export const useNavigationVoice = (
  onDireccion: (direccion: string) => void
) => {
  const iniciarGuia = () => {
    speak("Di llévame a seguido del lugar al que deseas ir.");

    // Implementación del reconocimiento de voz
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
      
      const destino = texto
        .replace("llévame a", "")
        .replace("llevame a", "")
        .replace("dirígeme a", "")
        .trim();

      if (!destino) {
        speak("No entendí el destino");
        return;
      }

      speak(`Buscando la dirección de ${destino}`);

      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
            destino
          )}&format=json&limit=1`
        );

        const data = await res.json();

        if (!data || data.length === 0) {
          speak("No encontré una dirección para ese lugar");
          return;
        }

        const direccion = data[0].display_name;
        speak(`Debes dirigirte a ${direccion}`);
        onDireccion(direccion);
      } catch (error) {
        speak("Hubo un error al buscar la dirección");
        console.error("Error buscando dirección:", error);
      }
    };

    recognition.onerror = (event: any) => {
      console.error("Error en reconocimiento de voz:", event.error);
      speak("Hubo un error con el reconocimiento de voz");
    };

    recognition.start();
  };

  return { iniciarGuia };
};