import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-dark ry-navbar shadow-sm" aria-label="Ana menü">
        <div className="container">
          <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/">
            <i className="bi bi-compass-fill text-warning"></i>
            <span>RotaYol</span>
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNav"
            aria-controls="mainNav"
            aria-expanded="false"
            aria-label="Menüyü aç"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="mainNav">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink className="nav-link" to="/seferler">Seferler</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/duyurular">Duyurular</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/hesaplayici">Bilet Hesaplayıcı</NavLink>
              </li>
              {isAdmin && (
                <li className="nav-item">
                  <NavLink className="nav-link text-warning fw-semibold" to="/yonetim">
                    <i className="bi bi-shield-lock me-1"></i>Yönetim
                  </NavLink>
                </li>
              )}
            </ul>
            <div className="d-flex align-items-center gap-2">
              {user ? (
                <>
                  <span className="text-light small me-2">
                    <i className="bi bi-person-circle me-1"></i>
                    {user.fullName}
                  </span>
                  <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
                    Çıkış
                  </button>
                </>
              ) : (
                <>
                  <Link className="btn btn-outline-light btn-sm" to="/giris">Giriş Yap</Link>
                  <Link className="btn btn-ry-accent btn-sm" to="/kayit">Kayıt Ol</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
