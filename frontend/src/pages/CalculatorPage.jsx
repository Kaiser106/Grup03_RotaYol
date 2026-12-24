import React, { useState } from 'react';
import api from '../services/api';
import { formatDuration } from '../components/TripCard';

export default function CalculatorPage() {
  const [distanceKm, setDistanceKm] = useState(490);
  const [passengerCount, setPassengerCount] = useState(1);
  const [passengerType, setPassengerType] = useState('Ogrenci');
  const [vehicleType, setVehicleType] = useState('Otobüs (2+1)');
  const [roundTrip, setRoundTrip] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleCalculate = async (e) => {
    e.preventDefault();
    setError('');
    if (distanceKm < 10 || distanceKm > 3000) {
      setError('Mesafe 10 ile 3000 km arasında olmalıdır.');
      return;
    }
    try {
      const res = await api.post('/calculator/cost', {
        distanceKm: Number(distanceKm),
        passengerCount: Number(passengerCount),
        passengerType,
        vehicleType,
        roundTrip
      });
      setResult(res.data);
    } catch {
      setError('Hesaplama sırasında bir hata oluştu.');
    }
  };

  return (
    <main className="container my-4">
      <h1 className="h4 fw-bold mb-3">Bilet Maliyeti &amp; Süre Hesaplayıcı</h1>
      <div className="row g-4">
        <div className="col-lg-6">
          <form onSubmit={handleCalculate} className="ry-card p-4">
            <div className="mb-3">
              <label htmlFor="cDist" className="form-label fw-semibold">Mesafe (km)</label>
              <input id="cDist" type="number" className="form-control" min="10" max="3000" value={distanceKm} onChange={(e) => setDistanceKm(e.target.value)} />
            </div>
            <div className="row g-3 mb-3">
              <div className="col-6">
                <label htmlFor="cCount" className="form-label fw-semibold">Yolcu Sayısı</label>
                <input id="cCount" type="number" className="form-control" min="1" max="20" value={passengerCount} onChange={(e) => setPassengerCount(e.target.value)} />
              </div>
              <div className="col-6">
                <label htmlFor="cType" className="form-label fw-semibold">Tarife</label>
                <select id="cType" className="form-select" value={passengerType} onChange={(e) => setPassengerType(e.target.value)}>
                  <option value="Tam">Tam</option>
                  <option value="Ogrenci">Öğrenci (%20)</option>
                  <option value="Yasli">65+ Yaş (%30)</option>
                  <option value="Cocuk">Çocuk (%50)</option>
                </select>
              </div>
            </div>
            <div className="mb-3">
              <label htmlFor="cVehicle" className="form-label fw-semibold">Araç Tipi</label>
              <select id="cVehicle" className="form-select" value={vehicleType} onChange={(e) => setVehicleType(e.target.value)}>
                <option value="Otobüs (2+1)">Otobüs (2+1)</option>
                <option value="Suit (1+1)">Suit (1+1)</option>
                <option value="Yüksek Hızlı Tren">Yüksek Hızlı Tren</option>
                <option value="Bölgesel Tren">Bölgesel Tren</option>
              </select>
            </div>
            <div className="form-check form-switch mb-3">
              <input id="cRound" className="form-check-input" type="checkbox" checked={roundTrip} onChange={(e) => setRoundTrip(e.target.checked)} />
              <label htmlFor="cRound" className="form-check-label">Gidiş-Dönüş (%10 ek indirim)</label>
            </div>
            {error && <div className="alert alert-danger py-2 small">{error}</div>}
            <button type="submit" className="btn btn-ry-accent w-100 py-2">Hesapla</button>
          </form>
        </div>

        <div className="col-lg-6">
          <div className="ry-card p-4 h-100 d-flex flex-column justify-content-center">
            {!result ? (
              <p className="text-muted text-center mb-0">
                Soldaki formu doldurup <strong>Hesapla</strong> butonuna basarak tahmini bilet ücretini, süreyi ve karbon salımını görün.
              </p>
            ) : (
              <div>
                <h2 className="h6 text-muted mb-1">Tahmini Toplam Tutar</h2>
                <div className="display-5 fw-bold text-primary mb-3">{result.totalPrice.toFixed(2)} TL</div>
                <ul className="list-group list-group-flush small">
                  <li className="list-group-item d-flex justify-content-between">
                    <span>Tek Yön Birim Fiyat</span>
                    <strong>{result.baseUnitPrice.toFixed(2)} TL</strong>
                  </li>
                  <li className="list-group-item d-flex justify-content-between">
                    <span>Tarife İndirimi</span>
                    <strong>%{Math.round(result.discountRate * 100)}</strong>
                  </li>
                  <li className="list-group-item d-flex justify-content-between">
                    <span>Gidiş-Dönüş İndirimi</span>
                    <strong>%{Math.round(result.roundTripDiscountRate * 100)}</strong>
                  </li>
                  <li className="list-group-item d-flex justify-content-between">
                    <span>Tahmini Yolculuk Süresi (tek yön)</span>
                    <strong>{formatDuration(result.estimatedDurationMinutes)}</strong>
                  </li>
                  <li className="list-group-item d-flex justify-content-between">
                    <span>Tahmini CO₂ Salımı</span>
                    <strong>{result.estimatedCo2Kg} kg</strong>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
