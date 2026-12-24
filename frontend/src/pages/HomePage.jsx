import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import TripCard from '../components/TripCard';

export default function HomePage() {
  const navigate = useNavigate();
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [trips, setTrips] = useState([]);
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    api.get('/trips').then((res) => setTrips(res.data.slice(0, 3))).catch(() => {});
    api.get('/announcements').then((res) => setAnnouncements(res.data.slice(0, 3))).catch(() => {});
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (origin.trim()) params.set('origin', origin.trim());
    if (destination.trim()) params.set('destination', destination.trim());
    navigate(`/seferler?${params.toString()}`);
  };

  return (
    <main className="container my-4">
      <section className="ry-hero shadow-sm mb-4">
        <div className="row align-items-center g-4">
          <div className="col-lg-6">
            <span className="badge bg-warning text-dark mb-2">Grup 3 • Şehirlerarası Ulaşım</span>
            <h1 className="display-6 fw-bold mb-2">Rotanı Planla, Yolculuğunu Kolaylaştır</h1>
            <p className="mb-0 opacity-75">
              Sefer arama, detaylı durak/saat çizelgeleri, güncel duyurular ve bilet maliyet hesaplayıcısı tek platformda.
            </p>
          </div>
          <div className="col-lg-6">
            <form onSubmit={handleSearch} className="bg-white text-dark p-3 p-md-4 rounded-4 shadow-sm">
              <div className="row g-2">
                <div className="col-md-6">
                  <label htmlFor="heroOrigin" className="form-label small fw-semibold">Kalkış Şehri</label>
                  <input
                    id="heroOrigin"
                    type="text"
                    className="form-control"
                    placeholder="Örn. Adana"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="heroDest" className="form-label small fw-semibold">Varış Şehri</label>
                  <input
                    id="heroDest"
                    type="text"
                    className="form-control"
                    placeholder="Örn. Ankara"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                  />
                </div>
                <div className="col-12 mt-3">
                  <button type="submit" className="btn btn-ry-accent w-100 py-2">
                    <i className="bi bi-search me-2"></i>Sefer Ara
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      <div className="row g-4">
        <section className="col-lg-8">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="h5 fw-bold mb-0">Öne Çıkan Seferler</h2>
            <Link to="/seferler" className="small text-decoration-none">Tümünü Gör →</Link>
          </div>
          {trips.map((trip) => (
            <TripCard key={trip.id} trip={trip} />
          ))}
        </section>

        <aside className="col-lg-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="h5 fw-bold mb-0">Duyuru Panosu</h2>
            <Link to="/duyurular" className="small text-decoration-none">Tümü →</Link>
          </div>
          {announcements.map((a) => (
            <div key={a.id} className="ry-card p-3 mb-3">
              <div className="d-flex justify-content-between align-items-center mb-1">
                <span className="badge bg-secondary-subtle text-secondary-emphasis">{a.category}</span>
                {a.isPinned && <i className="bi bi-pin-angle-fill text-warning" title="Sabitlenmiş"></i>}
              </div>
              <h3 className="h6 fw-bold mb-1">{a.Title || a.title}</h3>
              <p className="small text-muted mb-0">{a.content}</p>
            </div>
          ))}
          <Link to="/hesaplayici" className="btn btn-outline-primary w-100 mt-1">
            <i className="bi bi-calculator me-2"></i>Bilet &amp; Süre Hesaplayıcı
          </Link>
        </aside>
      </div>
    </main>
  );
}
