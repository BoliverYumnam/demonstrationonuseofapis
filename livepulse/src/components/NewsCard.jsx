import React, { useEffect, useState } from 'react';
import { NEWS_API_KEY, NEWSAPI_TOPHEADLINES } from '../api';
import Loader from './Loader';

export default function NewsCard() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!NEWS_API_KEY) return; // disabled
    setLoading(true);

    fetch(NEWSAPI_TOPHEADLINES())
      .then((r) => r.json())
      .then((data) => {
        if (data.status === 'ok') setArticles(data.articles || []);
        else setError(data.message || 'Failed to fetch news');
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (!NEWS_API_KEY) return (
    <div className="card news-card">
      <div className="card-header">News</div>
      <div className="card-body">
        <p>This widget requires a NewsAPI.org API key.</p>
        <p>Add your key in <code>src/api.js</code> under <code>NEWS_API_KEY</code>.</p>
      </div>
      <div className="card-footer">Top Headlines</div>
    </div>
  );

  if (loading) return <div className="card"><Loader /></div>;

  if (error) return (
    <div className="card">
      <div className="card-header">News</div>
      <div className="card-body">Error: {error}</div>
    </div>
  );

  return (
    <div className="card news-card">
      <div className="card-header">Top Headlines</div>
      <div className="card-body">
        {articles.slice(0, 6).map((a, i) => (
          <article key={i} className="news-item">
            {a.urlToImage && <img src={a.urlToImage} alt="" />}
            <div className="news-content">
              <a href={a.url} target="_blank" rel="noreferrer">{a.title}</a>
              <div className="meta">{a.source.name} • {new Date(a.publishedAt).toLocaleString()}</div>
            </div>
          </article>
        ))}
      </div>
      <div className="card-footer">Powered by NewsAPI.org</div>
    </div>
  );
}
