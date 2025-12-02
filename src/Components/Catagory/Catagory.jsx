import React from "react";
import { useNavigate } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import './Catagory.css';
import { useTranslation } from 'react-i18next';
import '../../i18n';

export default function CategorySection() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const categories = [
    { title: t('business'), desc: t('businessDesc'), icon: "./src/assets/1.svg" },
    { title: t('startup'), desc: t('startupDesc'), icon: "./src/assets/3.jpg", active: true },
    { title: t('economy'), desc: t('economyDesc'), icon: "./src/assets/2.svg" },
    { title: t('technology'), desc: t('technologyDesc'), icon: "./src/assets/4.svg" },
  ];

  const handleClick = (title) => {
    navigate(`/last`);
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4 fw-bold">{t('chooseCategory')}</h2>

      <div className="row d-flex justify-content-center gap-3">
        {categories.map((cat, index) => (
          <div
            key={index}
            onClick={() => handleClick(cat.title)}
            className={`category-card col-md-2 p-4 rounded ${cat.active ? "active-card" : ""}`}
            style={{ cursor: "pointer" }}
          >
            <div className="mb-3">
              <img src={cat.icon} alt={cat.title} className="category-icon" />
            </div>
            <h5 className="fw-bold">{cat.title}</h5>
            <p className="text-muted small-text">{cat.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
