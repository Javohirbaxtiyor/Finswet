import React from "react";
import "./Footer.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { useTranslation } from "react-i18next";
import '../../i18n';

export default function Footer() {
    const { t } = useTranslation();

    return (
        <footer className="footer">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-md-6">
                        <p className="mb-1">{t('address')}</p>
                        <p className="mb-0">
                            <a href="mailto:hello@finsweet.com">hello@finsweet.com</a>
                            &nbsp;&nbsp; 020 7993 2905
                        </p>
                    </div>
                    <div className="col-md-6 text-md-end mt-3 mt-md-0">
                        <div className="my-icons">
                            <a href="#"><img src="./src/assets/fb.svg" alt="fb" /></a>
                            <a href="#"><img src="./src/assets/tw.svg" alt="tw" /></a>
                            <a href="#"><img src="./src/assets/ig.svg" alt="ig" /></a>
                            <a href="#"><img src="./src/assets/in.svg" alt="in" /></a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
