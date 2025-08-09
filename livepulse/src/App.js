import React, { useState } from 'react';
import Header from './components/Header';
import WeatherCard from './components/WeatherCard';
import CryptoCard from './components/CryptoCard';
import NewsCard from './components/NewsCard';
import MovieCard from './components/MovieCard';
import ImageCard from './components/ImageCard';
import QuoteCard from './components/QuoteCard';

export default function App() {
  const [dark, setDark] = useState(true);

  return (
    <div className={dark ? 'app dark' : 'app light'}>
      <Header dark={dark} onToggle={() => setDark(!dark)} />

      <main className="container">
        <section className="grid">
          <WeatherCard />
          <CryptoCard />
          <NewsCard />
          <MovieCard />
          <ImageCard />
          <QuoteCard />
        </section>
      </main>

      <footer className="footer">Built with ❤️ — LivePulse</footer>
    </div>
  );
}
