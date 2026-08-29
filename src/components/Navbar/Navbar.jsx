import React from "react";
import "./Navbar.css";

export default function Navbar() {
  return (
    <header className="navbar">
      <nav className="navbar__content" dir="rtl">
        <a href="#home" className="logo">
          PIZZA
        </a>

        <div className="nav-links">
          <a href="#home">الرئيسية</a>
          <a href="#collection">قائمة الطعام</a>
          <a href="#about">قصتنا</a>
        </div>

        <a href="#collection" className="nav-button">
          اطلب الآن
        </a>
      </nav>
    </header>
  );
}