import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password.length < 8) {
      setError('Parola en az 8 karakter olmalı; büyük harf, küçük harf ve rakam içermelidir.');
      return;
    }
    try {
      await register(fullName, email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Kayıt oluşturulamadı.');
    }
  };

  return (
    <main className="container my-5" style={{ maxWidth: '460px' }}>
      <div className="ry-card p-4">
        <h1 className="h4 fw-bold mb-3 text-center">Kayıt Ol</h1>
        {error && <div className="alert alert-danger py-2 small">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="rName" className="form-label">Ad Soyad</label>
            <input id="rName" required minLength="3" className="form-control" value={fullName} onChange={(e) => setFullName(e.target.value)} />
          </div>
          <div className="mb-3">
            <label htmlFor="rEmail" className="form-label">E-posta</label>
            <input id="rEmail" type="email" required className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="mb-3">
            <label htmlFor="rPass" className="form-label">Parola</label>
            <input id="rPass" type="password" required className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} />
            <div className="form-text">En az 8 karakter, büyük/küçük harf ve rakam.</div>
          </div>
          <button type="submit" className="btn btn-ry-accent w-100 py-2">Hesap Oluştur</button>
        </form>
        <p className="small text-center mt-3 mb-0">
          Zaten hesabın var mı? <Link to="/giris">Giriş Yap</Link>
        </p>
      </div>
    </main>
  );
}
