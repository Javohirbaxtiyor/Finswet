import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import "./Steps.css";
import { useTranslation } from 'react-i18next';
import '../../i18n';

const Steps = () => {
  const { t, i18n } = useTranslation();

  return (
    <div className="container mt-4">
      <div className="banner-wrapper mb-4">
        <img
          src="./src/assets/w.png"
          className="img-fluid banner-img"
          alt="banner"
        />
      </div>

      <div className="content-wrapper">
        <div className="d-flex align-items-center gap-3 mb-2">
          <img
            src="./src/assets/a.svg"
            className="author-img"
            alt="author"
          />
          <div>
            <h6 className="author-name mb-0">{t('authorName')}</h6>
            <small className="text-muted">{t('postedOn')}</small>
          </div>
        </div>

        <h2 className="fw-bold mb-3">
          {t('stepTitleLine1')} <br /> {t('stepTitleLine2')}
        </h2>

        <p className="text-muted fw-semibold">
          {t('stepCategory')} (<span className="tag">#business</span>,
          <span className="tag">#screen</span>,
          <span className="tag">#life</span>)
        </p>

        <p className="text-muted lh-lg">{t('stepContent1')}</p>
        <p className="text-muted lh-lg">{t('stepContent2')}</p>
      </div>
    </div>
  );
};

export default Steps;
