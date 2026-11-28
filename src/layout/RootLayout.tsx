import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import TechBackground from "./TechBackground";
import { useLanguage } from "../i18n/context";

export default function RootLayout() {
  const { t } = useLanguage();
  return (
    <>
      <a href="#main" className="skip-link">
        {t.skip}
      </a>
      <TechBackground />
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
