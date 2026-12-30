import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="ks-footer pt-5 pb-4 mt-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-5">
            <h5 className="fw-bold text-white d-flex align-items-center gap-2 mb-3">
              <i className="bi bi-flower1 text-warning" />
              {t.brandName}
            </h5>
            <p className="small opacity-75 mb-3">{t.footer.about}</p>
            <div className="small text-warning-emphasis bg-warning bg-opacity-10 border border-warning border-opacity-25 rounded-3 p-2">
              <i className="bi bi-info-circle me-1 text-warning" />
              <span className="text-light opacity-90">{t.footer.note}</span>
            </div>
          </div>

          <div className="col-6 col-lg-3">
            <h6 className="fw-bold text-white mb-3">{t.footer.quickLinks}</h6>
            <ul className="list-unstyled small d-flex flex-column gap-2">
              <li><Link to="/">{t.nav.home}</Link></li>
              <li><Link to="/crops">{t.nav.crops}</Link></li>
              <li><Link to="/schemes">{t.nav.schemes}</Link></li>
              <li><Link to="/register">{t.nav.register}</Link></li>
            </ul>
          </div>

          <div className="col-6 col-lg-4">
            <h6 className="fw-bold text-white mb-3">{t.footer.officialResources}</h6>
            <ul className="list-unstyled small d-flex flex-column gap-2">
              <li>
                <a href="https://raitamitra.karnataka.gov.in/" target="_blank" rel="noopener noreferrer">
                  Raita Mitra (Karnataka) <i className="bi bi-box-arrow-up-right ms-1" />
                </a>
              </li>
              <li>
                <a href="https://pmkisan.gov.in/" target="_blank" rel="noopener noreferrer">
                  PM-KISAN Portal <i className="bi bi-box-arrow-up-right ms-1" />
                </a>
              </li>
              <li>
                <a href="https://pmfby.gov.in/" target="_blank" rel="noopener noreferrer">
                  PMFBY Crop Insurance <i className="bi bi-box-arrow-up-right ms-1" />
                </a>
              </li>
              <li>
                <a href="https://soilhealth.dac.gov.in/" target="_blank" rel="noopener noreferrer">
                  Soil Health Card <i className="bi bi-box-arrow-up-right ms-1" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-light border-opacity-25 my-4" />
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center small opacity-75">
          <span>© {new Date().getFullYear()} {t.footer.copyright}</span>
          <span>English • ಕನ್ನಡ</span>
        </div>
      </div>
    </footer>
  );
}
