import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Register.css";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import '../../i18n'; // i18n faylini to‘g‘ri yo‘l bilan import qil

export default function RegisterForm() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();

    if (
      !firstname.trim() ||
      !lastname.trim() ||
      !username.trim() ||
      !password.trim() ||
      !confirm.trim()
    ) {
      alert(t('fillAllFields'));
      return;
    }

    if (password !== confirm) {
      alert(t('passwordMismatch'));
      return;
    }
    navigate("/");
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <div className="w-100" style={{ maxWidth: "450px" }}>
        <h2 className="text-center mb-4 fw-bold">{t('registerTitle')}</h2>

        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder={t('firstname')}
            className="form-control mb-3 py-2"
            value={firstname}
            onChange={(e) => setFirstname(e.target.value)}
          />

          <input
            type="text"
            placeholder={t('lastname')}
            className="form-control mb-3 py-2"
            value={lastname}
            onChange={(e) => setLastname(e.target.value)}
          />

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
            className="form-control mb-3 py-2"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <input
            type="password"
            placeholder={t('confirmPassword')}
            className="form-control mb-4 py-2"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />

          <button type="submit" className="btn w-100 register-btn py-2 fw-semibold">
            {t('registerBtn')}
          </button>
        </form>
      </div>
    </div>
  );
}
