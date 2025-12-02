import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./login.css";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import '../../i18n'; // i18n faylini to‘g‘ri yo‘l bilan import qil

export default function LoginForm() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      alert(t('loginAlert'));
      return;
    }
    navigate("/");
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <div className="w-100" style={{ maxWidth: "450px" }}>
        <h2 className="text-center mb-4 fw-bold">{t('loginTitle')}</h2>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder={t('username')}
            className="form-control mb-3 py-2"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder={t('password')}
            className="form-control mb-4 py-2"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="btn w-100 register-btn py-2 fw-semibold">
            {t('loginBtn')}
          </button>
        </form>
      </div>
    </div>
  );
}
