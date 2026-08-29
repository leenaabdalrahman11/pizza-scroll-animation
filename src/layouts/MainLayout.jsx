import { Outlet } from "react-router";

import Navbar from "../components/Navbar/navbar.jsx";
import Footer from "../components/Footer/Footer.jsx";

export default function MainLayout() {
  return (
    <div className="app-layout">
      <Navbar />

      <main className="app-main">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}