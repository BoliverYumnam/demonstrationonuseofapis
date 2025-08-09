import React, { useEffect, useState } from 'react';
import { ITUNES_SEARCH } from '../api';
import Loader from './Loader';

export default function MovieCard() {
  const [query, setQuery] = useState('inception');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // initial fetch
    fetchMovies(query);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchMovies = async (q) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${ITUNES_SEARCH}?term=${encodeURIComponent(q)}&media=movie&limit=12`);
      const data = await res.json();
      setResults(data.results || []);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch movies');
    } finally {
      setLoading(false);
    }
  };

  const onSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    fetchMovies(query.trim());
  };

  return (
    <div className="card movie-card">
      <div className="card-header">Movie Search</div>
      <div className="card-body">
        <form className="search" onSubmit={onSearch}>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search movies... e.g. Interstellar" />
          <button className="btn">Search</button>
        </form>

        {loading ? (
          <Loader />
        ) : error ? (
          <div className="card-body">{error}</div>
        ) : (
          <div className="movies-grid">
            {results.map((m) => (
              <div className="movie" key={m.trackId || m.collectionId || m.trackName}>
                <img src={m.artworkUrl100 ? m.artworkUrl100.replace('100x100', '300x170') : 'https://via.placeholder.com/300x170'} alt={m.trackName} />
                <div className="movie-title">{m.trackName}</div>
                <div className="movie-meta">{m.primaryGenreName} • {m.releaseDate ? new Date(m.releaseDate).getFullYear() : '—'}</div>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="card-footer">Data: iTunes Search API</div>
    </div>
  );
}
