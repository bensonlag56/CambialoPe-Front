import React, { useEffect, useState } from 'react';
import { getAuction, makeBid } from '../api/auction';
import { useParams } from 'react-router-dom';

const AuctionDetail = () => {
  const { id } = useParams();
  const [auction, setAuction] = useState(null);
  const [monto, setMonto] = useState('');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchAuction = () => {
    setLoading(true);
    getAuction(id)
      .then(res => setAuction(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchAuction();
    // eslint-disable-next-line
  }, [id]);

  const handleBid = async () => {
    setMsg('');
    try {
      await makeBid(id, monto);
      setMsg('¡Oferta realizada!');
      fetchAuction();
    } catch (e) {
      setMsg(e.response?.data?.msg || 'Error al ofertar');
    }
  };

  if (loading) return <div>Cargando...</div>;
  if (!auction) return <div>No encontrada</div>;

  return (
    <div>
      <h2>Subasta #{auction.id}</h2>
      <p>Precio actual: {auction.precio_actual}</p>
      <p>Tiempo restante: {Math.floor(auction.tiempo_restante_segundos / 60)} min</p>
      <input
        type="number"
        value={monto}
        onChange={e => setMonto(e.target.value)}
        placeholder="Tu oferta"
      />
      <button onClick={handleBid}>Ofertar</button>
      <p>{msg}</p>
    </div>
  );
};

export default AuctionDetail;
