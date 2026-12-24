import React from 'react';
import { Link } from 'react-router-dom';

export function formatDuration(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h} sa ${m} dk` : `${h} sa`;
}

export function formatTime(iso) {
  return new Date(iso).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
}

export function formatDate(iso) {
  return new Date(iso).toLocaleDateString('tr-TR', { day: '2-digit', month: 'short' });
}

export default function TripCard({ trip }) {
  const seatPercent = Math.round(((trip.totalSeats - trip.availableSeats) / trip.totalSeats) * 100);

  return (
    <article className="ry-card p-3 p-md-4 mb-3">
      <div className="row align-items-center g-3">
        <div className="col-12 col-md-3">
          <div className="d-flex align-items-center gap-2 mb-1">
            <span className="badge text-bg-light border">{trip.code}</span>
            <span className="badge bg-info-subtle text-info-emphasis">{trip.vehicleType}</span>
          </div>
          <h3 className="h6 fw-bold mb-0">{trip.company}</h3>
          <small className="text-muted">{formatDate(trip.departureTime)}</small>
        </div>

        <div className="col-12 col-md-4">
          <div className="d-flex align-items-center justify-content-between text-center">
            <div>
              <div className="fs-5 fw-bold">{formatTime(trip.departureTime)}</div>
              <div className="small text-muted">{trip.origin}</div>
            </div>
            <div className="px-2 flex-grow-1">
              <div className="small text-muted">{formatDuration(trip.durationMinutes)}</div>
              <div className="border-top border-2 my-1"></div>
              <div className="small text-muted">{trip.distanceKm} km</div>
            </div>
            <div>
              <div className="fs-5 fw-bold">{formatTime(trip.arrivalTime)}</div>
              <div className="small text-muted">{trip.destination}</div>
            </div>
          </div>
        </div>

        <div className="col-6 col-md-2">
          <div className="small text-muted mb-1">Doluluk: %{seatPercent}</div>
          <div className="progress" style={{ height: '6px' }} aria-label="Koltuk doluluğu">
            <div
              className={`progress-bar ${seatPercent > 80 ? 'bg-danger' : 'bg-success'}`}
              style={{ width: `${seatPercent}%` }}
            ></div>
          </div>
          <div className="small text-muted mt-1">{trip.availableSeats} boş koltuk</div>
        </div>

        <div className="col-6 col-md-3 text-end">
          <div className="fs-4 fw-bold text-primary mb-2">{trip.price} TL</div>
          <Link to={`/seferler/${trip.id}`} className="btn btn-ry btn-sm">
            Duraklar &amp; Detay <i className="bi bi-arrow-right ms-1"></i>
          </Link>
        </div>
      </div>
    </article>
  );
}
