import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './i18n';

import Header from './Components/Header/Header';
import Homes from './Components/Homes/Home';
import Blogs from './Components/Blogs/Blog';
import Catagory from './Components/Catagory/Catagory';
import Register from './Components/Register/Register';
import Footer from './Components/Footer/Footer';
import Login from './Components/Login/login';
import About from './Components/About/About';
import AllPosts from './Components/AllPosts/AllPosts';
import Steps from './Components/Steps/Steps';
import Busines from './Components/Busines/Busines';

const App = () => {
  const { t } = useTranslation();

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<><Homes /><Blogs /><Catagory /></>} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/about" element={<About />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/page" element={<AllPosts />} />
        <Route path="/step" element={<Steps />} />
        <Route path="/last" element={<Busines />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
