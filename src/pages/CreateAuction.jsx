import React, { useState, useEffect } from 'react';
import { createAuction } from '../api/auction';
import { getMyObjects } from '../api/objects';

const CreateAuction = ({ onCreated }) => {
  const [form, setForm] = useState({
    objeto_id: '',
    precio_inicial: '',
    duracion_horas: 24,
    fecha_inicio: '',
    precio_buy_now: ''
  });
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [myObjects, setMyObjects] = useState([]);
  const [loadingObjects, setLoadingObjects] = useState(true);

  useEffect(() => {
    getMyObjects()
      .then(res => {
        // Soporta respuesta directa (array) o con items
        if (Array.isArray(res.data)) {
          setMyObjects(res.data);
        } else if (res.data.items && Array.isArray(res.data.items)) {
          setMyObjects(res.data.items);
        } else {
          setMyObjects([]);
        }
      })
      .catch(() => setMyObjects([]))
      .finally(() => setLoadingObjects(false));
  }, []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setMsg('');
    setLoading(true);
    try {
      const data = { ...form };
      if (!data.fecha_inicio) delete data.fecha_inicio;
      if (!data.precio_buy_now) delete data.precio_buy_now;
      data.precio_inicial = parseInt(data.precio_inicial, 10);
      data.duracion_horas = parseInt(data.duracion_horas, 10);
      await createAuction(data);
      setMsg('Subasta creada correctamente');
      setForm({ objeto_id: '', precio_inicial: '', duracion_horas: 24, fecha_inicio: '', precio_buy_now: '' });
      if (onCreated) onCreated();
    } catch (e) {
      setMsg(e.response?.data?.msg || 'Error al crear subasta');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: 16, marginBottom: 24 }}>
      <h3>Crear Subasta</h3>
      <div>
        <label>Selecciona un objeto: </label>
        {loadingObjects ? (
          <span>Cargando objetos...</span>
        ) : myObjects.length === 0 ? (
          <span>No tienes objetos registrados.</span>
        ) : (
          <select name="objeto_id" value={form.objeto_id} onChange={handleChange} required>
            <option value="">-- Selecciona --</option>
            {myObjects.map(obj => (
              <option key={obj.id} value={obj.id}>{obj.titulo}</option>
            ))}
          </select>
        )}
      </div>
      <div>
        <label>Precio inicial: </label>
        <input name="precio_inicial" type="number" value={form.precio_inicial} onChange={handleChange} required />
      </div>
      <div>
        <label>Duración (horas): </label>
        <select name="duracion_horas" value={form.duracion_horas} onChange={handleChange} required>
          <option value={24}>24</option>
          <option value={48}>48</option>
          <option value={72}>72</option>
        </select>
      </div>
      <div>
        <label>Fecha inicio (opcional): </label>
        <input name="fecha_inicio" type="datetime-local" value={form.fecha_inicio} onChange={handleChange} />
      </div>
      <div>
        <label>Precio "Buy Now" (opcional): </label>
        <input name="precio_buy_now" type="number" value={form.precio_buy_now} onChange={handleChange} />
      </div>
      <button type="submit" disabled={loading}>{loading ? 'Creando...' : 'Crear Subasta'}</button>
      <p>{msg}</p>
    </form>
  );
};

export default CreateAuction;