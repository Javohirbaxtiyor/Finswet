import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./AllPosts.css";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import '../../i18n'; // i18n faylini to‘g‘ri yo‘l bilan import qil

const posts = [
  {
    id: 1,
    category: "Startup",
    title: {
      en: "Design tips for designers that cover everything you need",
      ru: "Советы по дизайну для дизайнеров, охватывающие всё необходимое",
      uz: "Dizaynerlar uchun barcha kerakli dizayn tavsiyalari"
    },
    image: "./src/assets/1.png",
    desc: {
      en: "Duis aute irure dolor reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      ru: "Дуис ауте ирюре долор reprehenderit в voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      uz: "Duis aute irure dolor reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
    }
  },
  {
    id: 2,
    category: "Business",
    title: {
      en: "How to build rapport with your web design clients",
      ru: "Как наладить контакт с клиентами веб-дизайна",
      uz: "Veb-dizayn mijozlari bilan qanday yaxshi aloqalar o‘rnatish"
    },
    image: "./src/assets/2.png",
    desc: {
      en: "Duis aute irure dolor reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      ru: "Дуис ауте ирюре долор reprehenderit в voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      uz: "Duis aute irure dolor reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
    }
  },
  {
    id: 3,
    category: "Startup",
    title: {
      en: "Logo design trends to avoid in 2022",
      ru: "Тенденции дизайна логотипов, которых следует избегать в 2022 году",
      uz: "2022 yilda qochish kerak bo‘lgan logo dizayn trendlar"
    },
    image: "./src/assets/3.png",
    desc: {
      en: "Duis aute irure dolor reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      ru: "Дуис ауте ирюре долор reprehenderit в voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      uz: "Duis aute irure dolor reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
    }
  },
  {
    id: 4,
    category: "Technology",
    title: {
      en: "8 Figma design systems you can download for free today",
      ru: "8 систем дизайна Figma, которые вы можете скачать бесплатно сегодня",
      uz: "Bugun bepul yuklab olish mumkin bo‘lgan 8 ta Figma dizayn tizimi"
    },
    image: "./src/assets/4.png",
    desc: {
      en: "Duis aute irure dolor reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      ru: "Дуис ауте ирюре долор reprehenderit в voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      uz: "Duis aute irure dolor reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
    }
  },
  {
    id: 5,
    category: "Economy",
    title: {
      en: "Font sizes in UI design: The complete guide to follow",
      ru: "Размеры шрифтов в UI-дизайне: Полное руководство",
      uz: "UI dizayndagi shrift o‘lchamlari: to‘liq qo‘llanma"
    },
    image: "./src/assets/1.png",
    desc: {
      en: "Duis aute irure dolor reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      ru: "Дуис ауте ирюре долор reprehenderit в voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      uz: "Duis aute irure dolor reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
    }
  }
];

const AllPosts = () => {
  const navigate = useNavigate();
  const { i18n, t } = useTranslation();

  const handleClick = (id) => {
    navigate(`/step`);
  };

  return (
    <div className="container py-5">
      <input
        type="text"
        className="form-control mb-4 rounded-3 p-3"
        placeholder={t('searchPlaceholder')}
      />

      <h3 className="mb-4 fw-bold">{t('allPosts')}</h3>

      {posts.map((post) => (
        <div 
          key={post.id} 
          className="row mb-5 post-card" 
          onClick={() => handleClick(post.id)}
        >
          <div className="col-md-4">
            <img
              src={post.image}
              className="img-fluid rounded"
              alt={post.title[i18n.language]}
              style={{ height: "200px", objectFit: "cover", width: "100%" }}
            />
          </div>
          <div className="col-md-8 d-flex flex-column justify-content-center">
            <small className="text-uppercase text-primary fw-bold">
              {post.category}
            </small>
            <h4 className="fw-bold mt-2">{post.title[i18n.language]}</h4>
            <p className="text-muted">{post.desc[i18n.language]}</p>
          </div>
        </div>
      ))}

      <div className="text-center mt-4">
        <span className="mx-2">&lt; {t('prev')}</span>
        <span className="fw-bold mx-2">1 2 ... 10</span>
        <span className="mx-2">{t('next')} &gt;</span>
      </div>
    </div>
  );
};

export default AllPosts;
