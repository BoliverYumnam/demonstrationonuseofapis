import React, { useEffect, useState } from 'react';
import { QUOTE_RANDOM_URL, QUOTE_API_KEY } from '../api';
import Loader from './Loader';

export default function QuoteCard() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(QUOTE_RANDOM_URL, {
      headers: {
        "X-Api-Key": QUOTE_API_KEY
      }
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (data && data.length > 0) {
          setQuote({
            content: data[0].quote,
            author: data[0].author,
          });
        } else {
          setQuote({
            content: "No quote available right now. Try again later.",
            author: "Unknown",
          });
        }
      })
      .catch((err) => {
        console.error("Quote fetch error:", err.message);
        setQuote({
          content: "No quote available due to a network error.",
          author: "Unknown",
        });
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="card">
        <Loader />
      </div>
    );
  }

  return (
    <div className="card quote-card">
      <div className="card-header">Quote of the Moment</div>
      <div className="card-body">
        <blockquote>“{quote?.content}”</blockquote>
        <div className="author">— {quote?.author}</div>
      </div>
      <div className="card-footer">Source: API Ninjas</div>
    </div>
  );
}
