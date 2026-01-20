import { useState, useCallback } from 'react';
import { usuariosService, type Usuario, type CreateUsuarioRequest, type UpdateUsuarioRequest } from '../services/usersService';
import { useVoiceNavigation } from '../../../shared/contexts/VoiceNavigationContext';

export const useUsers = () => {
    const [users, setUsers] = useState<Usuario[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { speak } = useVoiceNavigation();

    const fetchUsers = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await usuariosService.getAll();
            setUsers(data);
        } catch (err: any) {
            setError(err.message || 'Error al cargar usuarios');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    const createUser = useCallback(async (data: CreateUsuarioRequest) => {
        setLoading(true);
        try {
            await usuariosService.create(data);
            speak('Usuario creado correctamente', 'high');
            await fetchUsers();
            return true;
        } catch (err: any) {
            const msg = err.message || 'Error al crear usuario';
            setError(msg);
            speak(`Error. ${msg}`, 'high');
            return false;
        } finally {
            setLoading(false);
        }
    }, [fetchUsers, speak]);

    const updateUser = useCallback(async (id: number, data: UpdateUsuarioRequest) => {
        setLoading(true);
        try {
            await usuariosService.update(id, data);
            speak('Usuario actualizado correctamente', 'high');
            await fetchUsers();
            return true;
        } catch (err: any) {
            const msg = err.message || 'Error al actualizar usuario';
            setError(msg);
            speak(`Error. ${msg}`, 'high');
            return false;
        } finally {
            setLoading(false);
        }
    }, [fetchUsers, speak]);

    const deleteUser = useCallback(async (id: number) => {
        setLoading(true);
        try {
            // Intentamos eliminación lógica primero si el servicio lo soporta,
            // o usamos el endpoint de eliminar que el backend manejará como lógico si así está configurado.
            await usuariosService.delete(id);
            speak('Usuario eliminado correctamente', 'high');
            await fetchUsers();
            return true;
        } catch (err: any) {
            const msg = err.message || 'Error al eliminar usuario';
            setError(msg);
            speak(`Error. ${msg}`, 'high');
            return false;
        } finally {
            setLoading(false);
        }
    }, [fetchUsers, speak]);

    return {
        users,
        loading,
        error,
        fetchUsers,
        createUser,
        updateUser,
        deleteUser,
    };
};