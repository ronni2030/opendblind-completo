/**
 * Perfil de Usuario - Integrado con Voz y Datos Reales
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useVoiceNavigation } from '../shared/contexts/VoiceNavigationContext';
import { useSpeechRecognition } from '../shared/hooks/useSpeechRecognition';
import { useUsers } from '../features/users/hooks/useUsers';
import { PageLayout } from '../shared/components/layout/PageLayout';
import { Card, Button, Input } from '../shared/components/ui';

const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { speak, captureVoiceValue } = useVoiceNavigation();
  const { registerCommands } = useSpeechRecognition();
  const { users, fetchUsers, updateUser, deleteUser, loading: apiLoading } = useUsers();

  // Asumimos el primer usuario para la demo/MVP o manejamos un ID fijo si no hay login real aún
  const [userId] = useState(1);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    nameUsers: '',
    emailUser: '',
    phoneUser: '',
  });

  const currentUser = users.find(u => u.id === userId) || users[0];

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  useEffect(() => {
    if (currentUser) {
      setFormData({
        nameUsers: currentUser.nameUsers || '',
        emailUser: currentUser.emailUser || '',
        phoneUser: currentUser.phoneUser || '',
      });
    }
  }, [currentUser]);

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (!formData.nameUsers.trim() || !formData.emailUser.trim()) {
      speak('Completa nombre y correo', 'high');
      return;
    }

    const success = await updateUser(currentUser?.id || userId, formData);
    if (success) {
      setEditing(false);
    }
  };

  const handleDelete = async () => {
    const success = await deleteUser(currentUser?.id || userId);
    if (success) {
      navigate('/');
    }
  };

  // Función mágica para llenar TODO el perfil por voz
  const fillProfileByVoice = async () => {
    setEditing(true);
    speak('Iniciando llenado de perfil por voz. Dime los datos después de la señal.', 'high');

    try {
      const name = await captureVoiceValue('¿Cuál es tu nombre completo?');
      setFormData(prev => ({ ...prev, nameUsers: name }));
      speak(`Entendido: ${name}`);

      const email = await captureVoiceValue('Dime tu correo electrónico');
      // Limpiar posibles espacios o formateos raros del reconocimiento de voz
      const cleanEmail = email.replace(/\s/g, '').toLowerCase();
      setFormData(prev => ({ ...prev, emailUser: cleanEmail }));
      speak(`Entendido: ${cleanEmail}`);

      const phone = await captureVoiceValue('¿Cuál es tu número de teléfono?');
      setFormData(prev => ({ ...prev, phoneUser: phone }));
      speak(`Entendido: ${phone}`);

      speak('Datos capturados. ¿Deseas guardar los cambios? Di guardar para confirmar o cancelar.');
      // En una implementación más avanzada, esperaríamos el comando "guardar"
    } catch (error) {
      speak('Error capturando datos. Intenta de nuevo.');
    }
  };

  // Registrar comandos de voz específicos de esta página
  useEffect(() => {
    const commands = [
      {
        command: 'Llenar perfil por voz',
        name: 'Llenar perfil por voz',
        keywords: ['llenar perfil', 'completar perfil', 'voz perfil'],
        action: () => fillProfileByVoice(),
      },
      {
        command: 'Editar perfil',
        name: 'Editar perfil',
        keywords: ['editar perfil', 'modificar perfil', 'cambiar perfil'],
        action: () => {
          setEditing(true);
          speak('Modo de edición activado');
        },
      },
      {
        command: 'Eliminar cuenta',
        name: 'Eliminar cuenta',
        keywords: ['eliminar cuenta', 'borrar perfil', 'dar de baja'],
        action: () => {
          speak('¿Estás seguro de eliminar el perfil? Di confirmar para proceder.', 'high');
          if (window.confirm('¿Deseas desactivar tu cuenta?')) {
            handleDelete();
          }
        },
      }
    ];

    registerCommands(commands);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [registerCommands]);

  return (
    <PageLayout title="Mi Perfil">
      <div className="space-y-4">
        {apiLoading && !editing ? (
          <Card className="text-center py-8 stagger-item">
            <div className="inline-block animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-purple-500 mb-3"></div>
            <p className="text-purple-200 font-semibold">Cargando perfil...</p>
          </Card>
        ) : (
          <>
            <Card className="text-center stagger-item">
              <div className="bg-linear-to-br from-purple-600 to-purple-800 rounded-full w-24 h-24 flex items-center justify-center text-5xl mb-4 mx-auto bounce-soft shadow-lg">
                👤
              </div>
              <h2 className="text-2xl font-bold drop-shadow-lg">{currentUser?.nameUsers || 'Usuario'}</h2>
              <p className="text-sm text-purple-200">@{currentUser?.userName || 'username'}</p>
            </Card>

            {!editing ? (
              <Card className="stagger-item" style={{ animationDelay: '0.1s' }}>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-purple-300">Nombre Completo</p>
                    <p className="font-bold drop-shadow">{currentUser?.nameUsers || 'Sin nombre'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-purple-300">Correo Electrónico</p>
                    <p className="font-bold drop-shadow">{currentUser?.emailUser || 'Sin correo'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-purple-300">Teléfono</p>
                    <p className="font-bold drop-shadow">{currentUser?.phoneUser || 'Sin teléfono'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-purple-300">Estado</p>
                    <span className="inline-block px-3 py-1 bg-green-600/80 border border-green-400/50 rounded-full text-xs font-semibold">
                      {currentUser?.estado || 'activo'}
                    </span>
                  </div>
                </div>
              </Card>
            ) : (
              <Card className="stagger-item" style={{ animationDelay: '0.1s' }}>
                <form onSubmit={handleSubmit} className="space-y-3">
                  <Input
                    label="Nombre Completo"
                    type="text"
                    value={formData.nameUsers}
                    onChange={(e) => setFormData({ ...formData, nameUsers: e.target.value })}
                    placeholder="Juan Pérez"
                    required
                  />

                  <Input
                    label="Correo Electrónico"
                    type="email"
                    value={formData.emailUser}
                    onChange={(e) => setFormData({ ...formData, emailUser: e.target.value })}
                    placeholder="correo@ejemplo.com"
                    required
                  />

                  <Input
                    label="Teléfono"
                    type="tel"
                    value={formData.phoneUser}
                    onChange={(e) => setFormData({ ...formData, phoneUser: e.target.value })}
                    placeholder="0991234567"
                  />

                  <div className="flex gap-3">
                    <Button
                      type="button"
                      onClick={() => {
                        setEditing(false);
                        if (currentUser) {
                          setFormData({
                            nameUsers: currentUser.nameUsers,
                            emailUser: currentUser.emailUser,
                            phoneUser: currentUser.phoneUser,
                          });
                        }
                        speak('Edición cancelada');
                      }}
                      variant="danger"
                      className="flex-1"
                    >
                      ❌ Cancelar
                    </Button>
                    <Button
                      type="submit"
                      disabled={apiLoading}
                      variant="success"
                      className="flex-1"
                    >
                      ✅ Guardar
                    </Button>
                  </div>
                </form>
              </Card>
            )}

            {!editing && (
              <Button
                onClick={() => {
                  setEditing(true);
                  speak('Modo de edición activado');
                }}
                variant="primary"
                fullWidth
                className="stagger-item"
                style={{ animationDelay: '0.2s' }}
              >
                ✏️ Editar Perfil
              </Button>
            )}

            <Button
              onClick={() => navigate('/settings')}
              variant="secondary"
              fullWidth
              className="stagger-item"
              style={{ animationDelay: '0.3s' }}
            >
              ⚙️ Ir a Configuración
            </Button>
          </>
        )}
      </div>
    </PageLayout>
  );
};

export default ProfilePage;