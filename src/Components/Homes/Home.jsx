import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import "./Home.css";
import { useTranslation } from 'react-i18next';
import '../../i18n';

export default function HeroSection() {
  const { t } = useTranslation();

  return (
    <div data-aos="fade-right" className="hero-container d-flex align-items-center">
      <div className="container text-white">
        <p className="text-uppercase small mb-2">
          {t('postedOn')} <span className="fw-bold">{t('startup')}</span>
        </p>

        <h1 className="display-4 fw-bold">
          {t('heroTitleLine1')} <br /> {t('heroTitleLine2')}
        </h1>

        <p className="opacity-75 mb-3">
          {t('by')} <span className="fw-semibold text-warning">{t('author')}</span> | {t('date')}
        </p>

        <p className="opacity-75 mb-4">
          {t('heroDescription')}
        </p>

        <button className="btn btn-warning px-4 py-2 fw-semibold">
          {t('readMore')} &gt;
        </button>
      </div>
    </div>
  );
}
