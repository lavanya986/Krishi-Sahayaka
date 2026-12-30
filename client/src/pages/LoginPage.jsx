import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { t, setLang } = useLanguage();
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const loggedInUser = await login(form.email, form.password);
      if (loggedInUser.preferredLanguage) {
        setLang(loggedInUser.preferredLanguage);
      }
      const fromPath = location.state?.from?.pathname;
      if (fromPath && fromPath !== '/login' && fromPath !== '/register') {
        navigate(fromPath, { replace: true });
      } else {
        navigate(loggedInUser.role === 'admin' ? '/admin' : '/dashboard', { replace: true });
      }
    } catch (err) {
      setError(err.response?.data?.message || t.common.errorGeneric);
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemo = (email, password) => {
    setForm({ email, password });
    setError('');
  };

  return (
    <div className="container ks-auth-wrapper">
      <div className="row justify-content-center w-100">
        <div className="col-md-8 col-lg-5">
          <div className="ks-card p-4 p-md-5">
            <div className="text-center mb-4">
              <div className="ks-icon-box ks-icon-green mx-auto mb-3">
                <i className="bi bi-flower1" />
              </div>
              <h2 className="fw-bold mb-1">{t.auth.loginTitle}</h2>
              <p className="text-muted small mb-0">{t.auth.loginSubtitle}</p>
            </div>

            {error && (
              <div className="alert alert-danger py-2 small d-flex align-items-center gap-2">
                <i className="bi bi-exclamation-circle-fill" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label" htmlFor="loginEmail">{t.auth.emailLabel}</label>
                <input
                  id="loginEmail"
                  type="email"
                  className="form-control"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="farmer@example.com"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label" htmlFor="loginPassword">{t.auth.passwordLabel}</label>
                <input
                  id="loginPassword"
                  type="password"
                  className="form-control"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••"
                  required
                />
              </div>

              <button type="submit" className="btn btn-ks-primary w-100 py-2" disabled={submitting}>
                {submitting ? (
                  <span className="spinner-border spinner-border-sm me-2" />
                ) : (
                  <i className="bi bi-box-arrow-in-right me-2" />
                )}
                {t.auth.signInBtn}
              </button>
            </form>

            <div className="text-center mt-3">
              <Link to="/register" className="small fw-semibold text-success text-decoration-none">
                {t.auth.noAccount}
              </Link>
            </div>

            <div className="mt-4 pt-3 border-top">
              <p className="small fw-semibold text-muted mb-2">{t.auth.demoTitle}</p>
              <div className="d-flex flex-column gap-2">
                <div className="d-flex align-items-center justify-content-between bg-light rounded-3 px-3 py-2 small">
                  <span>
                    <strong>{t.auth.demoFarmer}:</strong> ramesh@krushisahayak.in
                  </span>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-success py-0 px-2"
                    onClick={() => fillDemo('ramesh@krushisahayak.in', 'Farmer@123')}
                  >
                    {t.auth.fillDemo}
                  </button>
                </div>
                <div className="d-flex align-items-center justify-content-between bg-light rounded-3 px-3 py-2 small">
                  <span>
                    <strong>{t.auth.demoAdmin}:</strong> admin@krushisahayak.in
                  </span>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary py-0 px-2"
                    onClick={() => fillDemo('admin@krushisahayak.in', 'Admin@123')}
                  >
                    {t.auth.fillDemo}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
