import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const data = await login(email, password);
      navigate(data.role === 'Admin' ? '/yonetim' : '/');
    } catch (err) {
      setError(err.response?.data?.message || 'Giriş başarısız.');
    }
  };

  return (
    <main className="container my-5" style={{ maxWidth: '460px' }}>
      <div className="ry-card p-4">
        <h1 className="h4 fw-bold mb-3 text-center">Giriş Yap</h1>
        {error && <div className="alert alert-danger py-2 small">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="lEmail" className="form-label">E-posta</label>
            <input id="lEmail" type="email" required className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="mb-3">
            <label htmlFor="lPass" className="form-label">Parola</label>
            <input id="lPass" type="password" required className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <button type="submit" className="btn btn-ry w-100 py-2">Giriş Yap</button>
        </form>
        <div className="alert alert-light border small mt-3 mb-0">
          <strong>Demo Yönetici:</strong> admin@rotayol.tr / Admin123!<br />
          <strong>Demo Yolcu:</strong> yolcu@rotayol.tr / Yolcu123!
        </div>
        <p className="small text-center mt-3 mb-0">
          Hesabın yok mu? <Link to="/kayit">Kayıt Ol</Link>
        </p>
      </div>
    </main>
  );
}
