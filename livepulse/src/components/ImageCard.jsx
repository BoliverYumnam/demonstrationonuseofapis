import React, { useEffect, useState } from 'react';
import { PICSUM_LIST } from '../api';
import Loader from './Loader';

export default function ImageCard() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${PICSUM_LIST}?limit=8`)
      .then((r) => r.json())
      .then((data) => {
        setImages(data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="card"><Loader /></div>;

  return (
    <div className="card image-card">
      <div className="card-header">Image of the Moment</div>
      <div className="card-body">
        <div className="image-grid">
          {images.slice(0, 6).map((img) => (
            <figure key={img.id} className="thumb">
              <img src={`https://picsum.photos/id/${img.id}/600/350`} alt={img.author} />
              <figcaption>{img.author}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="card-footer">Images: Picsum.photos</div>
    </div>
  );
}
