
import React, { useEffect, useState } from 'react';
import { getActiveAuctions } from '../api/auction';
import { Link } from 'react-router-dom';
import CreateAuction from './CreateAuction';

const Auctions = () => {
  const [auctions, setAuctions] = useState([]);
  const [loading, setLoading] = useState(true);


  const fetchAuctions = () => {
    setLoading(true);
    getActiveAuctions()
      .then(res => setAuctions(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchAuctions();
  }, []);

  if (loading) return <div>Cargando subastas...</div>;

  return (
    <div>
      <h2>Subastas Activas</h2>
      <CreateAuction onCreated={fetchAuctions} />
      {auctions.length === 0 && <p>No hay subastas activas.</p>}
      {auctions.map(a => (
        <div key={a.id} style={{ border: '1px solid #ccc', margin: 10, padding: 10 }}>
          <p>Objeto ID: {a.objeto_id}</p>
          <p>Precio actual: {a.precio_actual}</p>
          <p>Tiempo restante: {Math.floor(a.tiempo_restante_segundos / 60)} min</p>
          <Link to={`/auction/${a.id}`}>Ver detalles</Link>
        </div>
      ))}
    </div>
  );
};

export default Auctions;
