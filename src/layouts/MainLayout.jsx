import { Outlet } from "react-router";
import Navbar from "../components/Navbar/navbar.jsx";

export default function MainLayout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </>
  );
}