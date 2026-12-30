import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export default function HomePage() {
  const { t } = useLanguage();
  const { isAuthenticated, isAdmin } = useAuth();

  const services = [
    {
      icon: 'bi-tree',
      color: 'ks-icon-green',
      title: t.home.service1Title,
      desc: t.home.service1Desc,
      to: '/crops',
    },
    {
      icon: 'bi-bank',
      color: 'ks-icon-amber',
      title: t.home.service2Title,
      desc: t.home.service2Desc,
      to: '/schemes',
    },
    {
      icon: 'bi-chat-dots',
      color: 'ks-icon-blue',
      title: t.home.service3Title,
      desc: t.home.service3Desc,
      to: isAuthenticated ? (isAdmin ? '/admin' : '/assistance') : '/register',
    },
    {
      icon: 'bi-exclamation-triangle',
      color: 'ks-icon-red',
      title: t.home.service4Title,
      desc: t.home.service4Desc,
      to: isAuthenticated ? (isAdmin ? '/admin' : '/complaints') : '/register',
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="ks-hero py-5">
        <div className="container py-lg-4">
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <span className="ks-hero-badge mb-3">
                <i className="bi bi-globe2" />
                {t.home.badge}
              </span>
              <h1 className="display-5 fw-bold lh-sm mb-3">{t.home.heroTitle}</h1>
              <p className="lead opacity-90 mb-4" style={{ maxWidth: '620px' }}>
                {t.home.heroSubtitle}
              </p>
              <div className="d-flex flex-wrap gap-3">
                {!isAuthenticated ? (
                  <Link to="/register" className="btn btn-ks-accent btn-lg px-4">
                    <i className="bi bi-person-plus me-2" />
                    {t.home.getStarted}
                  </Link>
                ) : (
                  <Link to={isAdmin ? '/admin' : '/dashboard'} className="btn btn-ks-accent btn-lg px-4">
                    <i className="bi bi-speedometer2 me-2" />
                    {isAdmin ? t.nav.adminDashboard : t.home.goDashboard}
                  </Link>
                )}
                <Link to="/crops" className="btn btn-outline-light btn-lg rounded-3 fw-semibold px-4">
                  <i className="bi bi-search me-2" />
                  {t.home.exploreCrops}
                </Link>
                <Link to="/schemes" className="btn btn-light btn-lg rounded-3 fw-semibold text-success px-4">
                  <i className="bi bi-bank me-2" />
                  {t.home.viewSchemes}
                </Link>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="ks-hero-card">
                <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
                  <i className="bi bi-patch-check-fill text-warning" />
                  {t.home.quickStatsTitle}
                </h5>
                <div className="d-flex flex-column gap-3">
                  <div className="bg-white bg-opacity-10 rounded-3 p-3 d-flex align-items-center justify-content-between">
                    <span className="small opacity-90">{t.home.stat1Label}</span>
                    <span className="fw-bold fs-5 text-warning">{t.home.stat1Val}</span>
                  </div>
                  <div className="bg-white bg-opacity-10 rounded-3 p-3 d-flex align-items-center justify-content-between">
                    <span className="small opacity-90">{t.home.stat2Label}</span>
                    <span className="fw-bold fs-5 text-warning">{t.home.stat2Val}</span>
                  </div>
                  <div className="bg-white bg-opacity-10 rounded-3 p-3 d-flex align-items-center justify-content-between">
                    <span className="small opacity-90">{t.home.stat3Label}</span>
                    <span className="fw-bold fs-6 text-warning">{t.home.stat3Val}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold text-success-emphasis">{t.home.servicesTitle}</h2>
          <p className="text-muted mb-0">{t.home.servicesSubtitle}</p>
        </div>

        <div className="row g-4">
          {services.map((svc) => (
            <div className="col-md-6 col-lg-3" key={svc.title}>
              <Link to={svc.to} className="text-decoration-none text-dark d-block h-100">
                <div className="ks-card ks-card-hover p-4 h-100 d-flex flex-column">
                  <div className={`ks-icon-box ${svc.color} mb-3`}>
                    <i className={`bi ${svc.icon}`} />
                  </div>
                  <h5 className="fw-bold mb-2">{svc.title}</h5>
                  <p className="text-muted small mb-0 flex-grow-1">{svc.desc}</p>
                  <div className="mt-3 text-success fw-semibold small">
                    {t.common.viewDetails} <i className="bi bi-arrow-right ms-1" />
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Simple 3-Step Flow */}
      <section className="container pb-5">
        <div className="ks-card p-4 p-lg-5">
          <h3 className="fw-bold text-center text-success-emphasis mb-4">{t.home.howTitle}</h3>
          <div className="row g-4 text-center">
            <div className="col-md-4">
              <div className="ks-icon-box ks-icon-green mx-auto mb-3">
                <i className="bi bi-person-check" />
              </div>
              <h5 className="fw-bold">{t.home.step1Title}</h5>
              <p className="text-muted small mb-0">{t.home.step1Desc}</p>
            </div>
            <div className="col-md-4">
              <div className="ks-icon-box ks-icon-amber mx-auto mb-3">
                <i className="bi bi-journal-text" />
              </div>
              <h5 className="fw-bold">{t.home.step2Title}</h5>
              <p className="text-muted small mb-0">{t.home.step2Desc}</p>
            </div>
            <div className="col-md-4">
              <div className="ks-icon-box ks-icon-blue mx-auto mb-3">
                <i className="bi bi-graph-up-arrow" />
              </div>
              <h5 className="fw-bold">{t.home.step3Title}</h5>
              <p className="text-muted small mb-0">{t.home.step3Desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="container pb-4">
        <div className="ks-page-header d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
          <div>
            <h3 className="fw-bold mb-1">{t.home.ctaTitle}</h3>
            <p className="mb-0 opacity-90">{t.home.ctaDesc}</p>
          </div>
          <div className="d-flex gap-2">
            <Link to="/schemes" className="btn btn-light text-success fw-semibold rounded-3 px-4">
              {t.home.viewSchemes}
            </Link>
            {!isAuthenticated && (
              <Link to="/register" className="btn btn-ks-accent px-4">
                {t.nav.register}
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
