import React, { useEffect, useState } from 'react';
import api from '../services/api';

const CATEGORIES = ['Tümü', 'Uyarı', 'Kampanya', 'Güzergah', 'Genel'];

export default function AnnouncementsPage() {
  const [items, setItems] = useState([]);
  const [category, setCategory] = useState('Tümü');

  useEffect(() => {
    const params = category !== 'Tümü' ? { category } : {};
    api.get('/announcements', { params }).then((res) => setItems(res.data)).catch(() => {});
  }, [category]);

  return (
    <main className="container my-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h1 className="h4 fw-bold mb-0">Duyuru Panosu</h1>
        <div className="btn-group btn-group-sm" role="group" aria-label="Kategori filtresi">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              className={`btn ${category === c ? 'btn-ry' : 'btn-outline-secondary'}`}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="row g-3">
        {items.map((a) => (
          <div key={a.id} className="col-md-6">
            <article className="ry-card p-3 h-100">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="badge bg-primary-subtle text-primary-emphasis">{a.category}</span>
                <small className="text-muted">
                  {a.isPinned && <i className="bi bi-pin-angle-fill text-warning me-2"></i>}
                  {new Date(a.createdAt).toLocaleDateString('tr-TR')}
                </small>
              </div>
              <h2 className="h6 fw-bold">{a.title}</h2>
              <p className="small text-muted mb-2">{a.content}</p>
              <div className="small text-secondary"><i className="bi bi-megaphone me-1"></i>{a.createdBy}</div>
            </article>
          </div>
        ))}
      </div>
    </main>
  );
}
