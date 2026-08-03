import React from 'react'
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  PerspectiveCamera,
} from "@react-three/drei";

import './navbar.css'
export default function Navbar() {
  return (
    <section className="navbar">
          <nav className="navbar">
        <a href="/" className="logo">
          LUXORA
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#collection">Collection</a>
          <a href="#about">About</a>
        </div>

        <button className="nav-button">
          Explore
        </button>
      </nav>
      </section>
  )
}
