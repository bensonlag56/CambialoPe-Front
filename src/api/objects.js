import api from './axios';

// Obtener objetos del usuario autenticado
export const getMyObjects = () => api.get('/my/objects');
