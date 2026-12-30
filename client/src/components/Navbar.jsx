import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const { isAuthenticated, isAdmin, isFarmer, user, logout } = useAuth();
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(false);

  const closeMenu = () => setExpanded(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark ks-navbar sticky-top py-2">
      <div className="container">
        <Link className="navbar-brand ks-brand text-white" to="/" onClick={closeMenu}>
          <span className="ks-brand-icon">
            <i className="bi bi-flower1" />
          </span>
          <span className="d-flex flex-column lh-1">
            <span className="fs-5">{t.brandName}</span>
            <small className="fw-normal opacity-75" style={{ fontSize: '0.68rem' }}>
              {lang === 'en' ? 'ಕೃಷಿ ಸಹಾಯಕ' : 'Krushi Sahayak'}
            </small>
          </span>
        </Link>

        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-controls="ksNavbar"
          aria-expanded={expanded}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className={`collapse navbar-collapse ${expanded ? 'show' : ''}`} id="ksNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-lg-1 ms-lg-3">
            <li className="nav-item">
              <NavLink className="nav-link" to="/" end onClick={closeMenu}>
                {t.nav.home}
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/crops" onClick={closeMenu}>
                {t.nav.crops}
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/schemes" onClick={closeMenu}>
                {t.nav.schemes}
              </NavLink>
            </li>

            {isFarmer && (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/dashboard" onClick={closeMenu}>
                    {t.nav.dashboard}
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/assistance" onClick={closeMenu}>
                    {t.nav.assistance}
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/complaints" onClick={closeMenu}>
                    {t.nav.complaints}
                  </NavLink>
                </li>
              </>
            )}

            {isAdmin && (
              <li className="nav-item">
                <NavLink className="nav-link" to="/admin" onClick={closeMenu}>
                  <i className="bi bi-shield-check me-1" />
                  {t.nav.adminDashboard}
                </NavLink>
              </li>
            )}
          </ul>

          <div className="d-flex flex-wrap align-items-center gap-2 mt-2 mt-lg-0">
            <div className="ks-lang-toggle" role="group" aria-label="Language switcher">
              <button
                type="button"
                className={`ks-lang-btn ${lang === 'en' ? 'active' : ''}`}
                onClick={() => setLang('en')}
              >
                EN
              </button>
              <button
                type="button"
                className={`ks-lang-btn ${lang === 'kn' ? 'active' : ''}`}
                onClick={() => setLang('kn')}
              >
                ಕನ್ನಡ
              </button>
            </div>

            {!isAuthenticated ? (
              <>
                <Link className="btn btn-sm btn-outline-light rounded-pill px-3 fw-semibold" to="/login" onClick={closeMenu}>
                  {t.nav.login}
                </Link>
                <Link className="btn btn-sm btn-ks-accent rounded-pill px-3" to="/register" onClick={closeMenu}>
                  {t.nav.register}
                </Link>
              </>
            ) : (
              <div className="d-flex align-items-center gap-2">
                <Link
                  to={isAdmin ? '/admin' : '/profile'}
                  className="btn btn-sm btn-light rounded-pill px-3 fw-semibold text-success d-inline-flex align-items-center gap-1"
                  onClick={closeMenu}
                >
                  <i className="bi bi-person-circle" />
                  <span className="text-truncate" style={{ maxWidth: '120px' }}>
                    {user?.name?.split(' ')[0]}
                  </span>
                </Link>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-light rounded-pill px-3 fw-semibold"
                  onClick={handleLogout}
                >
                  <i className="bi bi-box-arrow-right me-1" />
                  {t.nav.logout}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
