import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Blog.css";
import { useNavigate } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import '../../i18n'; // i18n faylini to‘g‘ri yo‘l bilan import qil

export default function PopularBlogs() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const blogs = [
    {
      id: 1,
      img: "./src/assets/1.png",
      author: "John Doe",
      date: "Aug 23, 2021",
      title: t('blogTitle1'),
      text: t('blogText1')
    },
    {
      id: 2,
      img: "./src/assets/2.png",
      author: "John Doe",
      date: "Aug 23, 2021",
      title: t('blogTitle2'),
      text: t('blogText2')
    },
    {
      id: 3,
      img: "./src/assets/3.png",
      author: "John Doe",
      date: "Aug 23, 2021",
      title: t('blogTitle3'),
      text: t('blogText3')
    }
  ];

  const handleCardClick = (id) => {
    navigate(`/page`);
  };

  return (
    <div className="container py-5">
      <h2 className="popular fw-bold mb-4">{t('popularBlogs')}</h2>

      <div className="row g-4">
        {blogs.map((b) => (
          <div 
            className="col-md-4" 
            key={b.id} 
            onClick={() => handleCardClick(b.id)} 
            style={{ cursor: "pointer" }}
          >
            <div className="blog-card shadow-sm">
              <div className="image-wrapper">
                <img src={b.img} className="img-fluid" alt="" />
              </div>

              <div className="p-3">
                <p className="small mb-1">
                  {t('by')} <span className="text-primary fw-semibold">{b.author}</span> | {b.date}
                </p>

                <h5 className="fw-bold">{b.title}</h5>

                <p className="text-muted">{b.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <hr className="border"/>
    </div>
  );
}
