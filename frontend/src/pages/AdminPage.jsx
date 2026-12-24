import React, { useEffect, useState } from 'react';
import api from '../services/api';

const emptyTrip = {
  code: '', origin: '', destination: '', company: '', vehicleType: 'Otobüs (2+1)',
  departureTime: '', arrivalTime: '', distanceKm: 400, price: 650, totalSeats: 36, availableSeats: 36, isActive: true
};

const emptyStop = {
  tripId: '', city: '', terminalName: '', stopOrder: 1, arrivalTime: '09:00', departureTime: '09:10', breakMinutes: 0
};

const emptyAnnouncement = { title: '', content: '', category: 'Genel', isPinned: false };

export default function AdminPage() {
  const [tab, setTab] = useState('trips');
  const [trips, setTrips] = useState([]);
  const [stops, setStops] = useState([]);
  const [announcements, setAnnouncements] = useState([]);

  const [tripForm, setTripForm] = useState(emptyTrip);
  const [stopForm, setStopForm] = useState(emptyStop);
  const [annForm, setAnnForm] = useState(emptyAnnouncement);

  const [editingTripId, setEditingTripId] = useState(null);
  const [editingStopId, setEditingStopId] = useState(null);
  const [editingAnnId, setEditingAnnId] = useState(null);

  const [filterTripId, setFilterTripId] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const loadData = async () => {
    try {
      const [tRes, sRes, aRes] = await Promise.all([
        api.get('/trips'),
        api.get('/stops'),
        api.get('/announcements')
      ]);
      setTrips(tRes.data);
      setStops(sRes.data);
      setAnnouncements(aRes.data);
    } catch {
      setErr('Veriler yüklenirken bir hata oluştu.');
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const resetNotice = () => {
    setMsg('');
    setErr('');
  };

  // --- SEFERLER ---
  const saveTrip = async (e) => {
    e.preventDefault();
    resetNotice();
    try {
      const payload = {
        ...tripForm,
        distanceKm: Number(tripForm.distanceKm),
        price: Number(tripForm.price),
        totalSeats: Number(tripForm.totalSeats),
        availableSeats: Number(tripForm.availableSeats)
      };
      if (editingTripId) {
        await api.put(`/trips/${editingTripId}`, payload);
        setMsg('Sefer güncellendi.');
      } else {
        await api.post('/trips', payload);
        setMsg('Yeni sefer eklendi.');
      }
      setTripForm(emptyTrip);
      setEditingTripId(null);
      loadData();
    } catch (error) {
      setErr(error.response?.data?.message || 'Sefer kaydedilemedi.');
    }
  };

  const deleteTrip = async (id) => {
    if (!window.confirm('Bu seferi silmek istediğinize emin misiniz?')) return;
    resetNotice();
    try {
      await api.delete(`/trips/${id}`);
      setMsg('Sefer silindi.');
      loadData();
    } catch {
      setErr('Sefer silinemedi.');
    }
  };

  const startEditTrip = (t) => {
    setEditingTripId(t.id);
    setTripForm({
      code: t.code,
      origin: t.origin,
      destination: t.destination,
      company: t.company,
      vehicleType: t.vehicleType,
      departureTime: t.departureTime.slice(0, 16),
      arrivalTime: t.arrivalTime.slice(0, 16),
      distanceKm: t.distanceKm,
      price: t.price,
      totalSeats: t.totalSeats,
      availableSeats: t.availableSeats,
      isActive: t.isActive
    });
  };

  // --- DURAKLAR ---
  const saveStop = async (e) => {
    e.preventDefault();
    resetNotice();
    try {
      const payload = {
        tripId: Number(stopForm.tripId),
        city: stopForm.city.trim(),
        terminalName: stopForm.terminalName.trim(),
        stopOrder: Number(stopForm.stopOrder),
        arrivalTime: stopForm.arrivalTime,
        departureTime: stopForm.departureTime,
        breakMinutes: Number(stopForm.breakMinutes)
      };
      if (editingStopId) {
        await api.put(`/stops/${editingStopId}`, payload);
        setMsg('Durak güncellendi.');
      } else {
        await api.post('/stops', payload);
        setMsg('Yeni durak eklendi.');
      }
      setStopForm(emptyStop);
      setEditingStopId(null);
      loadData();
    } catch (error) {
      setErr(error.response?.data?.message || 'Durak kaydedilemedi. Saat formatının SS:dd olduğundan emin olun.');
    }
  };

  const deleteStop = async (id) => {
    if (!window.confirm('Bu durağı silmek istediğinize emin misiniz?')) return;
    resetNotice();
    try {
      await api.delete(`/stops/${id}`);
      setMsg('Durak silindi.');
      loadData();
    } catch {
      setErr('Durak silinemedi.');
    }
  };

  const startEditStop = (s) => {
    setEditingStopId(s.id);
    setStopForm({
      tripId: String(s.tripId),
      city: s.city,
      terminalName: s.terminalName,
      stopOrder: s.stopOrder,
      arrivalTime: s.arrivalTime,
      departureTime: s.departureTime,
      breakMinutes: s.breakMinutes
    });
  };

  const getTripLabel = (tripId) => {
    const t = trips.find((x) => x.id === tripId);
    return t ? `${t.code} (${t.origin} → ${t.destination})` : `#${tripId}`;
  };

  const filteredStops = filterTripId
      ? stops.filter((s) => String(s.tripId) === String(filterTripId))
      : stops;

  // --- DUYURULAR ---
  const saveAnnouncement = async (e) => {
    e.preventDefault();
    resetNotice();
    try {
      if (editingAnnId) {
        await api.put(`/announcements/${editingAnnId}`, annForm);
        setMsg('Duyuru güncellendi.');
      } else {
        await api.post('/announcements', annForm);
        setMsg('Duyuru yayınlandı.');
      }
      setAnnForm(emptyAnnouncement);
      setEditingAnnId(null);
      loadData();
    } catch (error) {
      setErr(error.response?.data?.message || 'Duyuru kaydedilemedi.');
    }
  };

  const deleteAnnouncement = async (id) => {
    if (!window.confirm('Bu duyuruyu silmek istediğinize emin misiniz?')) return;
    resetNotice();
    try {
      await api.delete(`/announcements/${id}`);
      setMsg('Duyuru silindi.');
      loadData();
    } catch {
      setErr('Duyuru silinemedi.');
    }
  };

  return (
      <main className="container my-4">
        <h1 className="h4 fw-bold mb-3">Yönetim Paneli (CRUD)</h1>
        {msg && <div className="alert alert-success py-2 small">{msg}</div>}
        {err && <div className="alert alert-danger py-2 small">{err}</div>}

        <ul className="nav nav-tabs mb-4">
          <li className="nav-item">
            <button className={`nav-link ${tab === 'trips' ? 'active' : ''}`} onClick={() => setTab('trips')}>Sefer Yönetimi</button>
          </li>
          <li className="nav-item">
            <button className={`nav-link ${tab === 'stops' ? 'active' : ''}`} onClick={() => setTab('stops')}>Durak Yönetimi</button>
          </li>
          <li className="nav-item">
            <button className={`nav-link ${tab === 'announcements' ? 'active' : ''}`} onClick={() => setTab('announcements')}>Duyuru Yönetimi</button>
          </li>
        </ul>

        {tab === 'trips' && (
            <>
              <form onSubmit={saveTrip} className="ry-card p-3 mb-4">
                <h2 className="h6 fw-bold mb-3">{editingTripId ? 'Seferi Düzenle' : 'Yeni Sefer Ekle'}</h2>
                <div className="row g-2">
                  <div className="col-md-2"><input className="form-control form-control-sm" placeholder="Kod (RY-0107)" required value={tripForm.code} onChange={(e) => setTripForm({ ...tripForm, code: e.target.value })} /></div>
                  <div className="col-md-2"><input className="form-control form-control-sm" placeholder="Kalkış" required value={tripForm.origin} onChange={(e) => setTripForm({ ...tripForm, origin: e.target.value })} /></div>
                  <div className="col-md-2"><input className="form-control form-control-sm" placeholder="Varış" required value={tripForm.destination} onChange={(e) => setTripForm({ ...tripForm, destination: e.target.value })} /></div>
                  <div className="col-md-3"><input className="form-control form-control-sm" placeholder="Firma" required value={tripForm.company} onChange={(e) => setTripForm({ ...tripForm, company: e.target.value })} /></div>
                  <div className="col-md-3"><input className="form-control form-control-sm" placeholder="Araç Tipi" required value={tripForm.vehicleType} onChange={(e) => setTripForm({ ...tripForm, vehicleType: e.target.value })} /></div>
                  <div className="col-md-3"><input type="datetime-local" className="form-control form-control-sm" required value={tripForm.departureTime} onChange={(e) => setTripForm({ ...tripForm, departureTime: e.target.value })} /></div>
                  <div className="col-md-3"><input type="datetime-local" className="form-control form-control-sm" required value={tripForm.arrivalTime} onChange={(e) => setTripForm({ ...tripForm, arrivalTime: e.target.value })} /></div>
                  <div className="col-md-2"><input type="number" className="form-control form-control-sm" placeholder="Mesafe km" required value={tripForm.distanceKm} onChange={(e) => setTripForm({ ...tripForm, distanceKm: e.target.value })} /></div>
                  <div className="col-md-2"><input type="number" className="form-control form-control-sm" placeholder="Fiyat TL" required value={tripForm.price} onChange={(e) => setTripForm({ ...tripForm, price: e.target.value })} /></div>
                  <div className="col-md-1"><input type="number" className="form-control form-control-sm" placeholder="Toplam" required value={tripForm.totalSeats} onChange={(e) => setTripForm({ ...tripForm, totalSeats: e.target.value })} /></div>
                  <div className="col-md-1"><input type="number" className="form-control form-control-sm" placeholder="Boş" required value={tripForm.availableSeats} onChange={(e) => setTripForm({ ...tripForm, availableSeats: e.target.value })} /></div>
                </div>
                <div className="mt-3 d-flex gap-2">
                  <button type="submit" className="btn btn-ry btn-sm">{editingTripId ? 'Güncelle' : 'Ekle'}</button>
                  {editingTripId && <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => { setEditingTripId(null); setTripForm(emptyTrip); }}>İptal</button>}
                </div>
              </form>

              <div className="table-responsive ry-card">
                <table className="table table-hover align-middle mb-0 small">
                  <thead className="table-light">
                  <tr>
                    <th>Kod</th><th>Güzergah</th><th>Firma</th><th>Fiyat</th><th>Koltuk</th><th className="text-end">İşlem</th>
                  </tr>
                  </thead>
                  <tbody>
                  {trips.map((t) => (
                      <tr key={t.id}>
                        <td><strong>{t.code}</strong></td>
                        <td>{t.origin} → {t.destination}</td>
                        <td>{t.company}</td>
                        <td>{t.price} TL</td>
                        <td>{t.availableSeats}/{t.totalSeats}</td>
                        <td className="text-end">
                          <button className="btn btn-outline-primary btn-sm me-1" onClick={() => startEditTrip(t)}>Düzenle</button>
                          <button className="btn btn-outline-danger btn-sm" onClick={() => deleteTrip(t.id)}>Sil</button>
                        </td>
                      </tr>
                  ))}
                  </tbody>
                </table>
              </div>
            </>
        )}

        {tab === 'stops' && (
            <>
              <form onSubmit={saveStop} className="ry-card p-3 mb-4">
                <h2 className="h6 fw-bold mb-3">{editingStopId ? 'Durağı Düzenle' : 'Yeni Durak Ekle'}</h2>
                <div className="row g-2">
                  <div className="col-md-3">
                    <select className="form-select form-select-sm" required value={stopForm.tripId} onChange={(e) => setStopForm({ ...stopForm, tripId: e.target.value })}>
                      <option value="">Sefer Seçiniz...</option>
                      {trips.map((t) => (
                          <option key={t.id} value={t.id}>{t.code} — {t.origin} → {t.destination}</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-2"><input className="form-control form-control-sm" placeholder="Şehir" required value={stopForm.city} onChange={(e) => setStopForm({ ...stopForm, city: e.target.value })} /></div>
                  <div className="col-md-3"><input className="form-control form-control-sm" placeholder="Terminal / Durak Adı" required value={stopForm.terminalName} onChange={(e) => setStopForm({ ...stopForm, terminalName: e.target.value })} /></div>
                  <div className="col-md-1"><input type="number" min="1" max="30" className="form-control form-control-sm" placeholder="Sıra" required value={stopForm.stopOrder} onChange={(e) => setStopForm({ ...stopForm, stopOrder: e.target.value })} /></div>
                  <div className="col-md-1"><input className="form-control form-control-sm" placeholder="SS:dd" pattern="\d{2}:\d{2}" title="Varış (SS:dd)" required value={stopForm.arrivalTime} onChange={(e) => setStopForm({ ...stopForm, arrivalTime: e.target.value })} /></div>
                  <div className="col-md-1"><input className="form-control form-control-sm" placeholder="SS:dd" pattern="\d{2}:\d{2}" title="Kalkış (SS:dd)" required value={stopForm.departureTime} onChange={(e) => setStopForm({ ...stopForm, departureTime: e.target.value })} /></div>
                  <div className="col-md-1"><input type="number" min="0" max="120" className="form-control form-control-sm" placeholder="Mola" title="Mola (dk)" required value={stopForm.breakMinutes} onChange={(e) => setStopForm({ ...stopForm, breakMinutes: e.target.value })} /></div>
                </div>
                <div className="mt-3 d-flex gap-2">
                  <button type="submit" className="btn btn-ry btn-sm">{editingStopId ? 'Güncelle' : 'Durak Ekle'}</button>
                  {editingStopId && <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => { setEditingStopId(null); setStopForm(emptyStop); }}>İptal</button>}
                </div>
              </form>

              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="small text-muted">{filteredStops.length} durak listeleniyor</span>
                <select className="form-select form-select-sm w-auto" value={filterTripId} onChange={(e) => setFilterTripId(e.target.value)}>
                  <option value="">Tüm Seferler</option>
                  {trips.map((t) => (
                      <option key={t.id} value={t.id}>{t.code} ({t.origin} → {t.destination})</option>
                  ))}
                </select>
              </div>

              <div className="table-responsive ry-card">
                <table className="table table-hover align-middle mb-0 small">
                  <thead className="table-light">
                  <tr>
                    <th>Sefer</th><th>Sıra</th><th>Şehir / Terminal</th><th>Varış</th><th>Kalkış</th><th>Mola</th><th className="text-end">İşlem</th>
                  </tr>
                  </thead>
                  <tbody>
                  {filteredStops.map((s) => (
                      <tr key={s.id}>
                        <td><strong>{getTripLabel(s.tripId)}</strong></td>
                        <td>{s.stopOrder}</td>
                        <td>{s.city} — <span className="text-muted">{s.terminalName}</span></td>
                        <td>{s.arrivalTime}</td>
                        <td>{s.departureTime}</td>
                        <td>{s.breakMinutes} dk</td>
                        <td className="text-end">
                          <button className="btn btn-outline-primary btn-sm me-1" onClick={() => startEditStop(s)}>Düzenle</button>
                          <button className="btn btn-outline-danger btn-sm" onClick={() => deleteStop(s.id)}>Sil</button>
                        </td>
                      </tr>
                  ))}
                  </tbody>
                </table>
              </div>
            </>
        )}

        {tab === 'announcements' && (
            <>
              <form onSubmit={saveAnnouncement} className="ry-card p-3 mb-4">
                <h2 className="h6 fw-bold mb-3">{editingAnnId ? 'Duyuru Düzenle' : 'Yeni Duyuru Ekle'}</h2>
                <div className="row g-2">
                  <div className="col-md-6"><input className="form-control form-control-sm" placeholder="Başlık" required value={annForm.title} onChange={(e) => setAnnForm({ ...annForm, title: e.target.value })} /></div>
                  <div className="col-md-3">
                    <select className="form-select form-select-sm" value={annForm.category} onChange={(e) => setAnnForm({ ...annForm, category: e.target.value })}>
                      <option>Genel</option><option>Uyarı</option><option>Kampanya</option><option>Güzergah</option>
                    </select>
                  </div>
                  <div className="col-md-3 d-flex align-items-center">
                    <div className="form-check">
                      <input id="pinChk" type="checkbox" className="form-check-input" checked={annForm.isPinned} onChange={(e) => setAnnForm({ ...annForm, isPinned: e.target.checked })} />
                      <label htmlFor="pinChk" className="form-check-label small">Sabitle</label>
                    </div>
                  </div>
                  <div className="col-12"><textarea className="form-control form-control-sm" rows="2" placeholder="Duyuru içeriği..." required value={annForm.content} onChange={(e) => setAnnForm({ ...annForm, content: e.target.value })} /></div>
                </div>
                <div className="mt-3 d-flex gap-2">
                  <button type="submit" className="btn btn-ry btn-sm">{editingAnnId ? 'Güncelle' : 'Yayınla'}</button>
                  {editingAnnId && <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => { setEditingAnnId(null); setAnnForm(emptyAnnouncement); }}>İptal</button>}
                </div>
              </form>

              <div className="table-responsive ry-card">
                <table className="table table-hover align-middle mb-0 small">
                  <thead className="table-light">
                  <tr><th>Başlık</th><th>Kategori</th><th>Durum</th><th className="text-end">İşlem</th></tr>
                  </thead>
                  <tbody>
                  {announcements.map((a) => (
                      <tr key={a.id}>
                        <td><strong>{a.title}</strong></td>
                        <td>{a.category}</td>
                        <td>{a.isPinned ? 'Sabit' : 'Normal'}</td>
                        <td className="text-end">
                          <button className="btn btn-outline-primary btn-sm me-1" onClick={() => { setEditingAnnId(a.id); setAnnForm({ title: a.title, content: a.content, category: a.category, isPinned: a.isPinned }); }}>Düzenle</button>
                          <button className="btn btn-outline-danger btn-sm" onClick={() => deleteAnnouncement(a.id)}>Sil</button>
                        </td>
                      </tr>
                  ))}
                  </tbody>
                </table>
              </div>
            </>
        )}
      </main>
  );
}