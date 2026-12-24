import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';
import TripCard from '../components/TripCard';

export default function TripsPage() {
  const [searchParams] = useSearchParams();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [origin, setOrigin] = useState(searchParams.get('origin') || '');
  const [destination, setDestination] = useState(searchParams.get('destination') || '');
  const [vehicleType, setVehicleType] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('departure');

  const fetchTrips = async () => {
    setLoading(true);
    setError('');
    try {
      const params = { sortBy };
      if (origin.trim()) params.origin = origin.trim();
      if (destination.trim()) params.destination = destination.trim();
      if (vehicleType) params.vehicleType = vehicleType;
      if (maxPrice) params.maxPrice = maxPrice;

      const res = await api.get('/trips', { params });
      setTrips(res.data);
    } catch {
      setError('Seferler yüklenirken bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrips();
  }, [sortBy]);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchTrips();
  };

  return (
    <main className="container my-4">
      <h1 className="h4 fw-bold mb-3">Sefer Arama &amp; Filtreleme</h1>

      <form onSubmit={handleSubmit} className="ry-card p-3 mb-4">
        <div className="row g-2 align-items-end">
          <div className="col-md-3">
            <label htmlFor="fOrigin" className="form-label small mb-1">Kalkış</label>
            <input id="fOrigin" className="form-control" placeholder="Adana, Ankara..." value={origin} onChange={(e) => setOrigin(e.target.value)} />
          </div>
          <div className="col-md-3">
            <label htmlFor="fDest" className="form-label small mb-1">Varış</label>
            <input id="fDest" className="form-control" placeholder="İstanbul, İzmir..." value={destination} onChange={(e) => setDestination(e.target.value)} />
          </div>
          <div className="col-md-2">
            <label htmlFor="fType" className="form-label small mb-1">Araç Tipi</label>
            <select id="fType" className="form-select" value={vehicleType} onChange={(e) => setVehicleType(e.target.value)}>
              <option value="">Tümü</option>
              <option value="Otobüs">Otobüs</option>
              <option value="Suit">Suit (1+1)</option>
              <option value="Tren">Tren / YHT</option>
            </select>
          </div>
          <div className="col-md-2">
            <label htmlFor="fPrice" className="form-label small mb-1">Maks. Fiyat (TL)</label>
            <input id="fPrice" type="number" min="50" className="form-control" placeholder="1000" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
          </div>
          <div className="col-md-2">
            <button type="submit" className="btn btn-ry w-100">Filtrele</button>
          </div>
        </div>
      </form>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <span className="small text-muted">{trips.length} sefer bulundu</span>
        <select className="form-select form-select-sm w-auto" value={sortBy} onChange={(e) => setSortBy(e.target.value)} aria-label="Sıralama">
          <option value="departure">Kalkış saatine göre</option>
          <option value="price_asc">Fiyat: Artan</option>
          <option value="price_desc">Fiyat: Azalan</option>
          <option value="duration">Süre: En kısa</option>
        </select>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {loading ? (
        <div className="text-center py-5 text-muted">Seferler yükleniyor...</div>
      ) : trips.length === 0 ? (
        <div className="alert alert-info">Kriterlere uygun sefer bulunamadı.</div>
      ) : (
        trips.map((trip) => <TripCard key={trip.id} trip={trip} />)
      )}
    </main>
  );
}
