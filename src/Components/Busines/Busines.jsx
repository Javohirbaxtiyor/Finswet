import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Busines.css";
import { useTranslation } from "react-i18next";
import '../../i18n';

function BusinessPage() {
  const { t } = useTranslation();

  const posts = [
    {
      id: 1,
      title: t('busPost1'),
      img: "./src/assets/1.png"
    },
    {
      id: 2,
      title: t('busPost2'),
      img: "./src/assets/2.png"
    },
    {
      id: 3,
      title: t('busPost3'),
      img: "./src/assets/3.png"
    },
    {
      id: 4,
      title: t('busPost4'),
      img: "./src/assets/4.png"
    }
  ];

  return (
    <div className="business-page">
      <div className="header-section text-center py-5">
        <h1 className="fw-bold mb-3 page-title">{t('businessTitle')}</h1>
        <p className="text-muted header-text">
          {t('businessDesc')}
        </p>
        <p className="small blog-path mt-3">{t('blogPath')}</p>
      </div>

      <div className="container">
        <input
          type="text"
          className="form-control search-input my-4"
          placeholder={t('searchPlaceholder')}
        />

        <div className="posts-wrapper">
          {posts.map((post) => (
            <div key={post.id} className="post-item d-flex gap-4 mb-5">
              <img src={post.img} className="post-img" alt="post" />
              <div>
                <p className="post-category">{t('businessCategory')}</p>
                <h4 className="fw-bold post-title">{post.title}</h4>
                <p className="text-muted">
                  {t('businessPostDesc')}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="pagination-section text-center mt-4 mb-5">
          <span className="pagination-link">&lt; {t('prev')}</span>
          <span className="pagination-numbers mx-3">1 2 ... 10</span>
          <span className="pagination-link">{t('next')} &gt;</span>
        </div>
      </div>
    </div>
  );
}

export default BusinessPage;
