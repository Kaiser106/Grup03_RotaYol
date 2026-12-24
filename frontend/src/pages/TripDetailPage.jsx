import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../services/api';
import { formatDate, formatDuration, formatTime } from '../components/TripCard';

export default function TripDetailPage() {
  const { id } = useParams();
  const [trip, setTrip] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/trips/${id}`)
      .then((res) => setTrip(res.data))
      .catch(() => setError('Sefer detayı bulunamadı.'));
  }, [id]);

  if (error) {
    return (
      <main className="container my-5">
        <div className="alert alert-danger">{error}</div>
        <Link to="/seferler" className="btn btn-outline-secondary">← Seferlere Dön</Link>
      </main>
    );
  }

  if (!trip) return <main className="container my-5 text-muted">Yükleniyor...</main>;

  return (
    <main className="container my-4">
      <Link to="/seferler" className="small text-decoration-none d-inline-block mb-3">← Sefer Listesine Dön</Link>

      <div className="ry-card p-4 mb-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div>
            <span className="badge text-bg-light border me-2">{trip.code}</span>
            <span className="badge bg-info-subtle text-info-emphasis">{trip.vehicleType}</span>
            <h1 className="h4 fw-bold mt-2 mb-1">{trip.origin} → {trip.destination}</h1>
            <div className="text-muted small">{trip.company} • {formatDate(trip.departureTime)} • {formatTime(trip.departureTime)} – {formatTime(trip.arrivalTime)}</div>
          </div>
          <div className="text-end">
            <div className="fs-3 fw-bold text-primary">{trip.price} TL</div>
            <div className="small text-muted">{trip.availableSeats} / {trip.totalSeats} boş koltuk</div>
          </div>
        </div>
        <hr />
        <div className="row text-center g-3 small">
          <div className="col-4"><strong>Mesafe:</strong> {trip.distanceKm} km</div>
          <div className="col-4"><strong>Süre:</strong> {formatDuration(trip.durationMinutes)}</div>
          <div className="col-4"><strong>Durak Sayısı:</strong> {trip.stops?.length || 0}</div>
        </div>
      </div>

      <section className="ry-card p-4">
        <h2 className="h5 fw-bold mb-4"><i className="bi bi-geo-alt-fill text-danger me-2"></i>Durak &amp; Saat Çizelgesi</h2>
        {!trip.stops || trip.stops.length === 0 ? (
          <p className="text-muted mb-0">Bu sefer için henüz ara durak tanımlanmamış.</p>
        ) : (
          <div className="ry-timeline">
            {trip.stops.map((s) => (
              <div key={s.id} className="ry-timeline-item">
                <div className="d-flex flex-wrap justify-content-between align-items-start gap-2">
                  <div>
                    <div className="fw-bold">{s.stopOrder}. {s.city}</div>
                    <div className="small text-muted">{s.terminalName}</div>
                  </div>
                  <div className="text-end small">
                    <div><strong>Varış:</strong> {s.arrivalTime} | <strong>Kalkış:</strong> {s.departureTime}</div>
                    {s.breakMinutes > 0 && <span className="badge bg-warning-subtle text-warning-emphasis mt-1">{s.breakMinutes} dk mola</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
