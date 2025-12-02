import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./About.css";
import { useTranslation } from "react-i18next";
import '../../i18n'; // i18n faylini to‘g‘ri yo‘l bilan import qil

const About = () => {
  const { t } = useTranslation();

  return (
    <div className="container py-5">
      <div className="row bg-light p-4 rounded mb-5">
        <div className="col-md-6 mb-4">
          <h6 className="text-uppercase text-muted">{t('ourMission')}</h6>
          <h4>{t('missionTitle')}</h4>
          <p className="mt-2">{t('missionDesc')}</p>
        </div>
        <div className="col-md-6 mb-4">
          <h6 className="text-uppercase text-muted">{t('ourVision')}</h6>
          <h4>{t('visionTitle')}</h4>
          <p className="mt-2">{t('visionDesc')}</p>
        </div>
      </div>

      <div className="row align-items-center mb-5">
        <div className="col-md-6">
          <h3>{t('teamTitle')}</h3>
          <p className="text-muted mt-2">{t('teamSubtitle')}</p>
          <p>{t('teamDesc')}</p>
        </div>
        <div className="col-md-6">
          <div className="w-100 rounded overflow-hidden">
            <img
              src="./src/assets/about.png"
              alt="team"
              className="img-fluid rounded"
            />
          </div>
        </div>
      </div>

      <div className="row align-items-center mb-5">
        <div className="col-md-6">
          <img
            src="./src/assets/abaut.png"
            alt="blog start"
            className="img-fluid rounded"
          />
        </div>

        <div className="col-md-6">
          <h3>{t('whyBlogTitle')}</h3>
          <p className="text-muted mt-2">{t('whyBlogSubtitle')}</p>
          <p>{t('whyBlogDesc')}</p>
        </div>
      </div>
    </div>
  );
};

export default About;
