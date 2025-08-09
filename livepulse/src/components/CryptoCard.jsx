import React, { useEffect, useState } from 'react';
import { COINGECKO_MARKETS } from '../api';
import Loader from './Loader';

export default function CryptoCard() {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(`${COINGECKO_MARKETS}?vs_currency=usd&order=market_cap_desc&per_page=6&page=1&sparkline=false`)
      .then((r) => r.json())
      .then((data) => {
        setCoins(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="card"><Loader /></div>;

  if (error) return (
    <div className="card">
      <div className="card-header">Crypto</div>
      <div className="card-body">Error: {error}</div>
    </div>
  );

  return (
    <div className="card crypto-card">
      <div className="card-header">Crypto Prices</div>
      <div className="card-body">
        <ul className="coins">
          {coins.map((c) => (
            <li key={c.id} className="coin">
              <img src={c.image} alt="" width="28" height="28" />
              <div className="coin-info">
                <div className="coin-name">{c.name}</div>
                <div className="coin-price">${c.current_price.toLocaleString()}</div>
              </div>
              <div className={`coin-change ${c.price_change_percentage_24h >= 0 ? 'up' : 'down'}`}>
                {c.price_change_percentage_24h ? c.price_change_percentage_24h.toFixed(2) + '%' : '—'}
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="card-footer">Data: CoinGecko</div>
    </div>
  );
}
