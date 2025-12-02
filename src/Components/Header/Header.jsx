import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './Header.css';
import "bootstrap/dist/css/bootstrap.min.css";

const Header = () => {
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();

    const handleLogin = () => navigate("/login");

    const handleLanguageChange = (e) => i18n.changeLanguage(e.target.value);

    return (
        <nav className="navbar navbar-expand-lg nav-dark">
            <div className="container-fluid container">
                <img src="/src/assets/Logo.svg" alt="Logo" />

                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarContent">
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0 nav-gap">
                        <li className="nav-item"><NavLink className="nav-link text-white" to="/" end>{t('home')}</NavLink></li>
                        <li className="nav-item"><NavLink className="nav-link text-white" to="/blogs">{t('blog')}</NavLink></li>
                        <li className="nav-item"><NavLink className="nav-link text-white" to="/about">{t('about')}</NavLink></li>
                        <li className="nav-item"><NavLink className="nav-link text-white" to="/register">{t('register')}</NavLink></li>
                    </ul>

                    <button className="login-btn" onClick={handleLogin}>{t('login')}</button>
                    <select className="lang-box" value={i18n.language} onChange={handleLanguageChange}>
                        <option value="en">ENG</option>
                        <option value="ru">RU</option>
                        <option value="uz">UZ</option>
                    </select>
                </div>
            </div>
        </nav>
    );
};

export default Header;

