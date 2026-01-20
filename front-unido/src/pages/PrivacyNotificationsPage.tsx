import React, { useState } from 'react';
import { PageLayout } from '../shared/components/layout/PageLayout';
import { Card, Button } from '../shared/components/ui';
import { useVoiceNavigation } from '../shared/contexts/VoiceNavigationContext';

const PrivacyNotificationsPage: React.FC = () => {
    const { speak } = useVoiceNavigation();
    const [notifications, setNotifications] = useState({
        push: true,
        email: false,
        sms: true
    });
    const [retention, setRetention] = useState(30);

    const toggleNotify = (key: keyof typeof notifications) => {
        const newVal = !notifications[key];
        setNotifications({ ...notifications, [key]: newVal });
        speak(`${key} ${newVal ? 'Activado' : 'Desactivado'}`);
    };

    return (
        <PageLayout title="Privacidad y Alertas">
            <div className="space-y-6 pb-24">

                <section>
                    <h2 className="text-lg font-bold text-white mb-2 px-1">Canales de Alerta</h2>
                    <Card className="space-y-4 bg-gray-900 border border-gray-700">
                        {Object.entries(notifications).map(([key, value]) => (
                            <div key={key} className="flex items-center justify-between">
                                <span className="text-gray-300 capitalize font-bold">{key}</span>
                                <button
                                    onClick={() => toggleNotify(key as any)}
                                    className={`w-12 h-6 rounded-full p-1 transition-colors ${value ? 'bg-green-500' : 'bg-gray-600'}`}
                                >
                                    <div className={`w-4 h-4 bg-white rounded-full transition-transform ${value ? 'translate-x-6' : 'translate-x-0'}`} />
                                </button>
                            </div>
                        ))}
                    </Card>
                </section>

                <section>
                    <h2 className="text-lg font-bold text-white mb-2 px-1">Retención de Datos 🛡️</h2>
                    <Card className="bg-gray-900 border border-gray-700">
                        <p className="text-xs text-gray-400 mb-4">¿Cuánto tiempo guardamos tus rutas?</p>
                        <div className="grid grid-cols-3 gap-2">
                            {[7, 14, 30].map(days => (
                                <button
                                    key={days}
                                    onClick={() => { setRetention(days); speak(`Guardar por ${days} días`); }}
                                    className={`py-3 rounded-xl border-2 font-bold ${retention === days ? 'bg-blue-600 border-blue-400' : 'bg-gray-800 border-gray-700 text-gray-500'}`}
                                >
                                    {days}d
                                </button>
                            ))}
                        </div>
                    </Card>
                </section>

                <section className="bg-red-900/10 p-4 rounded-2xl border border-red-500/20">
                    <h3 className="text-red-400 font-bold mb-1">Zona de Seguridad</h3>
                    <p className="text-[10px] text-gray-400 mb-3">Tus datos están cifrados de extremo a extremo según los estándares de OpenBlind.</p>
                    <Button variant="danger" className="w-full py-2 text-xs" onClick={() => speak('Solicitud de eliminación enviada')}>
                        Borrar Todo mi Historial
                    </Button>
                </section>

            </div>
        </PageLayout>
    );
};

export default PrivacyNotificationsPage;
